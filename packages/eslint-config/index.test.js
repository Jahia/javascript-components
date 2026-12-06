/**
 * @jest-environment node
 */
'use strict';

const {ESLint} = require('eslint');
const config = require('./index');

const lint = async (code, filePath) => {
    const eslint = new ESLint({
        useEslintrc: false,
        baseConfig: config,
        // A module lints with its own Babel config, and this package has none
        overrideConfig: {
            parserOptions: {
                requireConfigFile: false,
                babelOptions: {presets: ['@babel/preset-react']}
            }
        },
        // Jest empties require.extensions, so the requireindex of eslint-plugin-i18next finds no rule
        plugins: {
            i18next: {rules: {'no-literal-string': require('eslint-plugin-i18next/lib/rules/no-literal-string')}}
        },
        resolvePluginsRelativeTo: __dirname
    });
    const [result] = await eslint.lintText(code, {filePath});
    const broken = result.messages.filter(message => message.fatal || message.message.startsWith('Definition for rule'));
    expect(broken).toEqual([]);
    return result.messages.map(message => message.ruleId);
};

describe('i18next/no-literal-string', () => {
    it('fails on a literal string in a component', async () => {
        const code = 'export const Title = () => <h1>Hello</h1>;\n';
        expect(await lint(code, 'src/Title.jsx')).toContain('i18next/no-literal-string');
    });

    it('fails on a literal string in a visible attribute', async () => {
        const code = 'export const Save = () => <Button label="Save"/>;\n';
        expect(await lint(code, 'src/Save.jsx')).toContain('i18next/no-literal-string');
    });

    it('passes on a translated string and on a non-visible attribute', async () => {
        const code = 'export const Save = ({t}) => <Button variant="ghost" label={t(\'save\')}/>;\n';
        expect(await lint(code, 'src/Save.jsx')).not.toContain('i18next/no-literal-string');
    });

    it('passes on a key passed to a render call', async () => {
        const code = 'export const Row = ({cell}) => <td>{cell.render(\'Cell\')}</td>;\n';
        expect(await lint(code, 'src/Row.jsx')).not.toContain('i18next/no-literal-string');
    });

    it('fails on a literal string in a mapped list', async () => {
        const code = 'export const List = ({items}) => <ul>{items.map(item => <li key={item}>Item</li>)}</ul>;\n';
        expect(await lint(code, 'src/List.jsx')).toContain('i18next/no-literal-string');
    });

    it('passes on a literal string in a test', async () => {
        const code = 'export const Title = () => <h1>Hello</h1>;\n';
        expect(await lint(code, 'src/Title.test.jsx')).not.toContain('i18next/no-literal-string');
    });
});

describe('cypress/require-data-selectors', () => {
    it('fails on a CSS selector in a Cypress test', async () => {
        const code = 'cy.get(\'.moonstone-button\').click();\n';
        expect(await lint(code, 'tests/cypress/e2e/button.cy.js')).toContain('cypress/require-data-selectors');
    });

    it('passes on a data selector in a Cypress test', async () => {
        const code = 'cy.get(\'[data-sel-role="save"]\').click();\n';
        expect(await lint(code, 'tests/cypress/e2e/button.cy.js')).not.toContain('cypress/require-data-selectors');
    });

    it('does not apply outside a Cypress test', async () => {
        const code = 'cy.get(\'.moonstone-button\').click();\n';
        expect(await lint(code, 'src/button.js')).not.toContain('cypress/require-data-selectors');
    });
});
