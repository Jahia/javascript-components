---
# Allowed version bumps: patch, minor, major
"@jahia/eslint-config": major
---

Added two lint rules that can fail the lint of a project that upgrades to this version.

- `i18next/no-literal-string` fails on a literal string that the user sees in a component. It checks JSX text, a string literal in a JSX expression such as a ternary, a visible attribute of a component such as `label`, `title` or `placeholder`, and JSX passed in an attribute such as `actions` or `header`. Tests, stories and Cypress files are exempt. Move the string to a translation, or disable the rule on its line for a string that is not translated, such as a query keyword. The README of the package lists the attributes and the cases that the rule skips.
- `cypress/require-data-selectors` fails on a `cy.get()` call in a Cypress test whose selector does not start with `[data-` or `@`, a selector held in a variable included. Select the element through a `data-sel-role` or `data-testid` attribute.
