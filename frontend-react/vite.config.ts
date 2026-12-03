import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

import packageJson from './package.json' with { type: 'json' };

const banner = transformBanner({
	name: packageJson.name,
	version: packageJson.version,
	description: packageJson.description,
	author: `${packageJson.author.name} <${packageJson.author.email}>`,
	homepage: packageJson.homepage,
	license: 'MIT. Copyright (c) 2023 WüSpace e. V.'
});

/**
 * Packages that must not get bundled into the library.
 */
const externalPackages = Object.keys({
	...packageJson.dependencies,
	...packageJson.peerDependencies
});

// https://vite.dev/config/
export default defineConfig({
	build: {
		lib: {
			entry: [
				resolve(import.meta.dirname, 'src/lib/index.ts'),
				resolve(import.meta.dirname, 'src/lib/mod-application.ts'),
				resolve(import.meta.dirname, 'src/lib/mod-auth.ts'),
				resolve(import.meta.dirname, 'src/lib/mod-nats.ts'),
				resolve(import.meta.dirname, 'src/lib/mod-user-data.ts'),
				resolve(import.meta.dirname, 'src/lib/mod-utils.ts'),
				resolve(import.meta.dirname, 'src/lib/mod-widget.ts')
			],
			formats: ['es'],
			fileName: (_format, entryName) => `${entryName}.js`
		},
		sourcemap: true,
		rolldownOptions: {
			// Externalize dependencies including their subpaths (e.g., `react/jsx-runtime`),
			// but keep CSS imports (e.g., bootstrap-icons) bundled into `telestion.css`
			external: id =>
				!/\.s?css$/.test(id) &&
				externalPackages.some(pkg => id === pkg || id.startsWith(`${pkg}/`)),
			output: {
				// added after minification so that it doesn't get stripped
				postBanner: banner
			}
		}
	},
	css: {
		preprocessorOptions: {
			scss: {
				// Silence deprecation warnings caused by Bootstrap 5's Sass sources
				quietDeps: true,
				// Bootstrap 5 doesn't support the Sass module system (`@use`) yet, so we need to keep using `@import`
				silenceDeprecations: ['import']
			}
		}
	},
	resolve: {
		alias: {
			'@wuespace/telestion': resolve(import.meta.dirname, 'src/lib')
		}
	},
	plugins: [react()],
	test: {
		environment: 'happy-dom'
	}
});

function transformBanner(banner: Record<string, string>) {
	return (
		'/**\n' +
		Object.entries(banner)
			.map(([key, value]) => ` * ${key}: ${value}\n`)
			.join('') +
		'**/'
	);
}
