import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tsParser from '@typescript-eslint/parser'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    files: ['src/context/PersonaContext.tsx'],
    rules: {
      'no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^persona$' },
      ],
      'react-refresh/only-export-components': [
        'error',
        { allowExportNames: ['usePersona'] },
      ],
    },
  },
  {
    files: ['src/context/ThemeContext.tsx'],
    rules: {
      'no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^theme$' },
      ],
      'react-refresh/only-export-components': [
        'error',
        { allowExportNames: ['useTheme'] },
      ],
    },
  },
  {
    files: ['src/context/ReferralContext.tsx'],
    rules: {
      'no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^rawCode$' },
      ],
      'react-refresh/only-export-components': [
        'error',
        { allowExportNames: ['useReferral'] },
      ],
    },
  },
  {
    files: ['src/context/LanguageContext.tsx'],
    rules: {
      'no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^language$' },
      ],
      'react-refresh/only-export-components': [
        'error',
        { allowExportNames: ['useLanguage'] },
      ],
    },
  },
  {
    files: ['api/**/*.ts', 'vite.config.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
])
