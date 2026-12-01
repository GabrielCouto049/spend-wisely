import js from '@eslint/js'
import globals from 'globals'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import perfectionist from 'eslint-plugin-perfectionist'
import security from 'eslint-plugin-security'
import sonarjs from 'eslint-plugin-sonarjs'
import tailwindcss from 'eslint-plugin-tailwindcss'
import testingLibrary from 'eslint-plugin-testing-library'
import vitest from '@vitest/eslint-plugin'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import unicorn from 'eslint-plugin-unicorn'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'coverage']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      {
        plugins: { 'jsx-a11y': jsxA11y },
        rules: jsxA11y.configs.recommended.rules,
      },
      security.configs.recommended,
      sonarjs.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      tailwindcss.configs.recommended,
      perfectionist.configs['recommended-natural'],
      unicorn.configs.recommended,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    settings: {
      tailwindcss: {
        cssConfigPath: './src/styles/global.css',
      },
    },
    rules: {
      'unicorn/filename-case': ['error', {
        cases: { camelCase: true, kebabCase: true, pascalCase: true },
        ignore: ['createUISlice'],
      }],
      'unicorn/name-replacements': 'off',
      'unicorn/no-empty-file': 'off',
    },
  },
  {
    files: ['src/components/ui/**/*.{ts,tsx}'],
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    files: ['src/tests/**/*.{ts,tsx}'],
    extends: [
      testingLibrary.configs['flat/react'],
      vitest.configs.recommended,
      vitest.configs.env,
    ],
    languageOptions: {
      globals: globals.node,
    },
  },
])
