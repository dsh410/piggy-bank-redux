import globals from 'globals';
import reactRefresh from 'eslint-plugin-react-refresh';
import { configs } from 'eslint-config-airbnb-extended/legacy';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  // Folders the linter should skip
  globalIgnores(['dist']),

  // The Airbnb style guide rules: JavaScript, React, accessibility, and hooks
  ...configs.react.recommended,
  ...configs.react.hooks,

  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // Settings that only make sense for our Vite app
  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      'react-refresh': reactRefresh,
    },
    rules: {
      // Newer React does not need "import React" at the top of every file
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',

      // Fast refresh: the page updates without losing data when you save.
      // This lets "export default connect(...)(MyComponent)" work with it.
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true, extraHOCs: ['connect'] },
      ],
    },
  },

  // React 19 no longer checks propTypes, so this Airbnb rule does not help us
  {
    files: ['**/*.{js,jsx}'],
    rules: {
      'react/prop-types': 'off',
    },
  },

  // Classic Redux reducers always look like (state = startingState, action).
  // Airbnb wants default values last, but Redux needs state first.
  {
    files: ['src/reducers/**/*.js'],
    rules: {
      'default-param-last': 'off',
    },
  },

  // Config files (like this one) may import dev-only packages.
  // The import checker also cannot find some newer packages, so skip that check here.
  {
    files: ['*.config.js'],
    rules: {
      'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
      'import/no-unresolved': 'off',
    },
  },
]);
