import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  globalIgnores([
    // Logs
    '**/logs/',
    '**/*.log*',

    // Build products
    'build/',
    '**/.docusaurus/',
    '**/__generated__/',
    '**/dist/',
    '**/fixtures/',

    // Testing
    '**/coverage/',
    '**/test/',

    // misc
    '**/.idea/',
    '**/.github/',
    '**/.vscode/',
    '**/.claude/',

    // Temp
    '**/.temp/',
    '**/temp/',

    // Uploads
    '**/uploads/',

    // Cache
    '**/.cache/',
    '**/.module-cache/',
    '**/.cache-loader/',

    // Yarn
    '.yarn/',
    '**/.pnp.*',

    'static/',
    '**/tailwind.config.js',
    '**/postcss.config.js',
  ]),

  js.configs.recommended,
  ...tsPlugin.configs['flat/recommended'],
  prettierRecommended,

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-require-imports': 'warn',
      'prettier/prettier': ['error', {}, { usePrettierrc: true }],
      'linebreak-style': 'off',
    },
  },

  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: {
      parserOptions: {
        project: 'tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
