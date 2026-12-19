import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Folders the linter should skip
  globalIgnores(['dist']),

  // Rules for all our app code
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Let "export default connect(...)(MyComponent)" work with fast refresh
      'react-refresh/only-export-components': [
        'error',
        { allowConstantExport: true, extraHOCs: ['connect'] },
      ],

      // Catch typos: a variable you made but never used
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],

      // Use === instead of == (== can give surprising answers)
      eqeqeq: ['error', 'always'],

      // Use const when a value never changes, and never use var
      'prefer-const': 'error',
      'no-var': 'error',

      // Leftover console.log lines are a warning, not an error
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },

  // Extra rules just for reducers (the Redux "rule books")
  {
    files: ['src/reducers/**/*.js'],
    rules: {
      // Every switch needs a "default" case. In a reducer, the default
      // returns the old state, so unknown actions do not break anything.
      'default-case': 'error',

      // Never change "state" or "action" directly. Always return a NEW object.
      // This is the number one Redux rule.
      'no-param-reassign': ['error', { props: true }],
    },
  },
])
