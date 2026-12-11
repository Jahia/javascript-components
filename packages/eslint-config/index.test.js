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

    const visibleAttributes = ['alt', 'aria-description', 'aria-label', 'aria-placeholder', 'aria-roledescription', 'aria-valuetext', 'label', 'placeholder', 'title'];
    const nativeAttributes = ['alt', 'aria-label', 'placeholder', 'title'];

    it.each(visibleAttributes)('fails on a literal string in the attribute %s of a component', async attribute => {
        const code = `export const Save = () => <Button ${attribute}="Save"/>;\n`;
        expect(await lint(code, 'src/Save.jsx')).toContain('i18next/no-literal-string');
    });

    it.each(visibleAttributes)('fails on the attribute %s of a native tag only when the plugin checks it', async attribute => {
        const code = `export const Save = () => <div ${attribute}="Save"/>;\n`;
        const rules = await lint(code, 'src/Save.jsx');
        if (nativeAttributes.includes(attribute)) {
            expect(rules).toContain('i18next/no-literal-string');
        } else {
            expect(rules).not.toContain('i18next/no-literal-string');
        }
    });

    it('passes on any attribute of a link, which the plugin lists as an SVG tag', async () => {
        const code = 'export const Download = () => <a title="Download" href="/file">{null}</a>;\n';
        expect(await lint(code, 'src/Download.jsx')).not.toContain('i18next/no-literal-string');
    });

    it('fails on a literal string in a JSX expression', async () => {
        const code = 'export const Toggle = ({isOpen}) => <span>{isOpen ? \'Close\' : \'Open\'}</span>;\n';
        expect(await lint(code, 'src/Toggle.jsx')).toContain('i18next/no-literal-string');
    });

    it.each(['actions', 'body', 'children', 'content', 'description', 'fallback', 'footer', 'header', 'helper', 'mainActions', 'message', 'subtitle', 'tooltip'])('fails on a literal string in JSX passed in the attribute %s', async attribute => {
        const code = `export const Confirm = () => <Dialog ${attribute}={<Button>Cancel</Button>}/>;\n`;
        expect(await lint(code, 'src/Confirm.jsx')).toContain('i18next/no-literal-string');
    });

    it('passes on JSX passed in an attribute that is not listed, a gap of the plugin', async () => {
        const code = 'export const Confirm = () => <Dialog toolbarLeft={<Button>Cancel</Button>}/>;\n';
        expect(await lint(code, 'src/Confirm.jsx')).not.toContain('i18next/no-literal-string');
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
