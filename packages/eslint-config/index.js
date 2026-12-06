'use strict';

module.exports = {
    parser: '@babel/eslint-parser',
    parserOptions: {
        allowImportExportEverywhere: true
    },
    env: {
        browser: true,
        es6: true,
        jest: true
    },
    extends: ['xo', 'xo-react'],
    settings: {
        react: {
            version: '16.8'
        }
    },
    globals: {
        contextJsParameters: false
    },
    plugins: [
        'jest',
        'i18next'
    ],
    rules: {
        // ESLint base rules
        indent: [
            'error',
            4,
            {
                ignoredNodes: ['JSXElement *', 'JSXElement'],
                SwitchCase: 1
            }
        ],
        'no-negated-condition': 'warn',
        'no-useless-escape': 'warn',
        camelcase: 'error',
        'comma-dangle': ['error', 'never'],
        'operator-linebreak': ['error', 'after'],
        // React specific rules
        'react/jsx-fragments': 'off',
        'react/jsx-indent': ['error', 4],
        'react/jsx-indent-props': ['error', 'first'],
        'react/jsx-first-prop-new-line': 0,
        'react/jsx-max-props-per-line': ['error', {
            maximum: 1,
            when: 'multiline'
        }],
        'react/require-default-props': 0,
        'react/static-property-placement': 0,
        'react/state-in-constructor': 0,
        'react/boolean-prop-naming': ['error', {rule: '^((is|has)[A-Z]([A-Za-z0-9]?)+|disabled|readOnly|autoFocus)'}],
        'react/function-component-definition': [
            'error',
            {
                namedComponents: 'arrow-function',
                unnamedComponents: 'arrow-function'
            }
        ],
        'react/jsx-no-useless-fragment': ['error', {allowExpressions: true}],
        'jsx-quotes': [
            'error',
            'prefer-double'
        ],

        // "prop-types" is deprecated in favor of TypeScript, stop enforcing it
        'react/prop-types': 'off',

        // A string that the user sees goes through i18n; the README states what the plugin skips
        'i18next/no-literal-string': ['error', {
            mode: 'jsx-only',
            // The plugin skips all the JSX inside an attribute outside this list, so it names the attributes that carry JSX
            'jsx-attributes': {
                include: [
                    'actions',
                    'alt',
                    'aria-description',
                    'aria-label',
                    'aria-placeholder',
                    'aria-roledescription',
                    'aria-valuetext',
                    'body',
                    'children',
                    'content',
                    'description',
                    'fallback',
                    'footer',
                    'header',
                    'helper',
                    'label',
                    'mainActions',
                    'message',
                    'placeholder',
                    'subtitle',
                    'title',
                    'tooltip'
                ]
            },
            // The defaults of the plugin, and the calls whose argument is a key or a format, such as cell.render('Cell')
            callees: {
                exclude: [
                    'i18n(ext)?',
                    't',
                    'require',
                    'addEventListener',
                    'removeEventListener',
                    'postMessage',
                    'getElementById',
                    'dispatch',
                    'commit',
                    'includes',
                    'indexOf',
                    'endsWith',
                    'startsWith',
                    'console\\..+',
                    'format',
                    'render'
                ]
            }
        }]
    },
    // Each pattern ends with "*", so that ESLint lints no file that it did not lint before
    overrides: [
        {
            files: ['**/*.test.*', '**/*.spec.*', '**/__tests__/**/*', '**/*.stories.*', '**/*.story.*', '**/cypress/**/*', '**/*.cy.*'],
            rules: {
                'i18next/no-literal-string': 'off'
            }
        },
        {
            files: ['**/cypress/**/*', '**/*.cy.*'],
            plugins: ['cypress'],
            rules: {
                'cypress/require-data-selectors': 'error'
            }
        }
    ]
};
