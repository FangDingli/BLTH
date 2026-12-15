/** @type {import('stylelint').Config} */
export default {
  ignoreFiles: ['src/components/**', 'src/App.vue', 'src/assets/css/element-dark-css-vars.css'],
  extends: [
    'stylelint-config-standard',
    'stylelint-config-recommended-vue',
    'stylelint-config-recess-order',
  ],
  rules: {
    'selector-class-pattern': [
      '^[a-z][-a-z0-9]+(__[-a-z0-9]+)?(--[a-z0-9]+)?$',
      {
        message: (selector) => `Selector class ${selector} violates BEM Convention`,
      },
    ],
  },
}
