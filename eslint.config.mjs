import comments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import eslint from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import perfectionist from 'eslint-plugin-perfectionist';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['node_modules/', 'public/assets/', 'vendor/', 'webpack.config.js', 'eslint.config.mjs'] },
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  tseslint.configs.strict,
  comments.recommended,
  prettierRecommended,
  eslintReact.configs['recommended-type-checked'],
  sonarjs.configs.recommended,
  {
    languageOptions: {
      globals: globals.browser,
      parserOptions: { project: 'tsconfig.json' },
    },
    plugins: { perfectionist },
    rules: {
      '@typescript-eslint/array-type': ['error', { default: 'generic' }],
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: false }],
      '@typescript-eslint/no-invalid-void-type': ['error', { allowAsThisParameter: true }],
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/promise-function-async': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: {
            memberTypes: [
              'public-static-field',
              'protected-static-field',
              'private-static-field',

              'public-instance-field',
              'protected-instance-field',
              'private-instance-field',

              'constructor',

              'public-instance-method',
              'protected-instance-method',
              'private-instance-method',

              'public-static-method',
              'protected-static-method',
              'private-static-method',
            ],
            order: 'alphabetically',
          },
        },
      ],
      '@eslint-community/eslint-comments/no-unused-disable': 'error',
      'perfectionist/sort-jsx-props': 'error',
      'sonarjs/no-nested-conditional': 'off',
      'sonarjs/no-nested-template-literals': 'off',
      'sort-keys': 'error',
      'sort-imports': ['error', { allowSeparatedGroups: true }],
    },
  },
);
