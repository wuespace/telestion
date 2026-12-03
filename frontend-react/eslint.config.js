import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import tsdoc from 'eslint-plugin-tsdoc';
import prettierConfig from 'eslint-config-prettier/flat';

export default defineConfig([
	globalIgnores(['dist', 'types', 'docs', 'features', 'eslint.config.js']),
	{
		files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.strictTypeChecked,
			tseslint.configs.stylisticTypeChecked
		],
		languageOptions: {
			globals: globals.browser,
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname
			}
		},
		rules: {
			'@typescript-eslint/no-confusing-void-expression': 'off',
			'@typescript-eslint/consistent-type-definitions': 'off',
			// required by `verbatimModuleSyntax`
			'@typescript-eslint/consistent-type-imports': 'error'
		}
	},
	{
		files: ['src/**/*.{js,ts,jsx,tsx}'],
		extends: [
			eslintReact.configs['recommended-type-checked'],
			eslintReact.configs['disable-conflict-eslint-plugin-react-hooks'],
			reactHooks.configs.flat['recommended-latest'],
			jsxA11y.configs.strict
		],
		rules: {
			// duplicate of `react-hooks/set-state-in-effect`
			'@eslint-react/set-state-in-effect': 'off'
		}
	},
	{
		plugins: { tsdoc },
		rules: {
			'tsdoc/syntax': 'warn'
		}
	},
	// Formatting is handled by Prettier itself (`pnpm run style`), so we only disable conflicting rules here
	prettierConfig
]);
