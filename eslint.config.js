import globals from 'globals';
import reactRefresh from 'eslint-plugin-react-refresh';
import { configs } from 'eslint-config-airbnb-extended/legacy';
import { defineConfig, globalIgnores } from 'eslint/config';

// Airbnb already bans some code shapes with "no-restricted-syntax".
// We copy its list here so we can add our own ban without losing theirs.
const airbnbRestrictedSyntax = configs.react.recommended
  .map((config) => (config.rules || {})['no-restricted-syntax'])
  .filter(Boolean)
  .pop()
  .slice(1);

export default defineConfig([
  // Folders the linter should skip
  globalIgnores(['dist', '**/*.ts', '**/*.tsx']),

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

  // Our own rule: no if statements. Use a ternary instead,
  // like: return isEnough ? newState : state;
  {
    files: ['**/*.{js,jsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...airbnbRestrictedSyntax,
        {
          selector: 'IfStatement',
          message: 'No if statements in this project. Use a ternary instead: condition ? valueIfTrue : valueIfFalse',
        },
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

  // Test files: tell the lint robot that Jest gives us test and expect
  {
    files: ['**/*.test.{js,jsx}'],
    languageOptions: {
      globals: globals.jest,
    },
    rules: {
      'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },
  // Let JavaScript files import TypeScript files, like './actions' (actions.ts)
  {
    files: ['**/*.{js,jsx}'],
    settings: {
      'import/resolver': {
        node: { extensions: ['.js', '.jsx', '.ts', '.tsx'] },
      },
    },
    rules: {
      'import/extensions': ['error', 'ignorePackages', {
        js: 'never', jsx: 'never', ts: 'never', tsx: 'never',
      }],
    },
  },
]);
