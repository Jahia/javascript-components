<h1 align="center">Welcome to @jahia/eslint-config 👋</h1>
<p>
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-blue.svg?cacheSeconds=2592000" />
  <a href="../../LICENSE.txt" target="_blank">
    <img alt="License: JAHIA'S DUAL LICENSING" src="https://img.shields.io/badge/License-JAHIA'S DUAL LICENSING-yellow.svg" />
  </a>
  <a href="https://twitter.com/Jahia" target="_blank">
    <img alt="Twitter: Jahia" src="https://img.shields.io/twitter/follow/Jahia.svg?style=social" />
  </a>
</p>

> Provide Jahia ESLint shareable config to lint your JS projects.

## Install

Add this package to the `devDependencies` of the project you intend to add ESLint to.
This can be accomplished using `yarn` with the following command:

```sh
yarn add -D @jahia/eslint-config
```

or using `npm` with the following one:

```npm i -D @jahia/eslint-config ```

ESLint loads every plugin that the configuration names, `eslint-plugin-i18next` and `eslint-plugin-cypress` included. A project that lists its ESLint plugins in its `devDependencies` adds `eslint-plugin-i18next` 6 and `eslint-plugin-cypress` 2 or 3. `eslint-plugin-i18next` needs Node.js 18.10 or later.


## Configure

Create a file named `.eslintrc.json` as a sibling of your `package.json`, with the following content:

    ```json
    {
      "extends": "@jahia"
    }
    ```

Update the scripts in your `package.json` to something like:

    ```json
    {
      "build": "yarn lint && yarn webpack",
      "lint": "eslint --ext js,jsx .",
      "lint:fix": "eslint --ext js,jsx --fix ."
    }
    ```

Additionally you may want to add a file `.eslintignore` as a sibling of your `package.json`, with the following content:
    ```
    node
    node_modules
    target
    build
    ```

Also depending on your need your can override some rules in the `.eslintrc.json` file by redefining them.

## Rules for the strings and the Cypress selectors

The configuration turns on two rules beyond the `xo` presets:

- `i18next/no-literal-string` fails on a literal string that the user sees in a component. It skips test files, stories and Cypress files. In a component, it checks:
  - JSX text, such as `<h1>Hello</h1>`;
  - a string literal in a JSX expression, such as `{isOpen ? 'Close' : 'Open'}`, unless it is the argument of a call that the configuration exempts, such as `t('key')`, `cell.render('Cell')` or `date.format('LL')`;
  - the visible attributes `alt`, `aria-description`, `aria-label`, `aria-placeholder`, `aria-roledescription`, `aria-valuetext`, `label`, `placeholder` and `title` of a component, such as `<Button label="Save"/>`;
  - the attributes that carry JSX, such as `<Dialog actions={<Button>Cancel</Button>}/>`: `actions`, `body`, `children`, `content`, `description`, `fallback`, `footer`, `header`, `helper`, `mainActions`, `message`, `subtitle` and `tooltip`.

  The rule has three gaps, which come from `eslint-plugin-i18next`:
  - On a native HTML tag, it checks only `alt`, `aria-label`, `placeholder` and `title`. On `<a>` and on an SVG tag, it checks no attribute.
  - It skips all the JSX passed in an attribute outside these lists, so `<Dialog toolbarLeft={<Button>Cancel</Button>}/>` passes. A project that redefines the rule in its own configuration can add such an attribute to its `include` list.
  - It skips all the JSX passed to an exempt call, so `root.render(<h1>Hello</h1>)` passes.
- `cypress/require-data-selectors` fails on a `cy.get()` call in a file under a `cypress` folder or named `*.cy.*`, when its selector does not start with `[data-` or `@`. The rule reads only a literal selector, so it also fails on a selector held in a variable.

A string that is not translated, such as a query keyword, disables the rule on the line of its element. The rule reports JSX text on the line where the text starts, so the element and its text share one line:

```jsx
<div>
    {/* eslint-disable-next-line i18next/no-literal-string */}
    <Typography>SELECT * FROM</Typography>
</div>
```

**Many IDE support eslint configuration, do not forget to activate the option**

## Usage

If you added the scripts in your `package.json`, you can do: 

```sh
yarn lint
```

or with *npm*:

```sh
npm run lint
```

## Author

👤 **Jahia**

* Website: https://www.jahia.com
* Twitter: [@Jahia](https://twitter.com/Jahia)
* Github: [@Jahia](https://github.com/Jahia)

## 🤝 Contributing

Contributions, issues and feature requests are welcome!<br />Feel free to check [issues page](https://jira.jahia.com).

## Show your support

Give a ⭐️ if this project helped you!

## 📝 License

Copyright © 2019 [Jahia](https://github.com/Jahia).<br />
This project is [JAHIA'S DUAL LICENSING](../../LICENSE.txt) licensed.

***
_This README was generated with ❤️ by [readme-md-generator](https://github.com/kefranabg/readme-md-generator)_
