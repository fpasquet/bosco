// ESLint de l'interface Next.js : socle + règles Next (Core Web Vitals), hooks React, accessibilité stricte, un
// composant par fichier et frontières entre routes, fonctionnalités et code partagé.
import nextPlugin from '@next/eslint-plugin-next';
import boundaries from 'eslint-plugin-boundaries';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import { readFileSync } from 'node:fs';
import { base } from './base.mjs';

/**
 * @typedef {import('./base.mjs').BaseOptions & { architecture?: 'error' | 'warn' }} NextOptions
 * `architecture` : niveau des règles d'organisation (un composant par fichier, frontières, mises en page sans état) ;
 * 'warn' le temps d'une migration.
 */

const SHARED = ['shared-ui', 'shared-components', 'shared-layouts', 'shared-hooks', 'shared-lib', 'lib'];

/** @param {string} root @returns {string} */
function reactVersion(root) {
  const { dependencies = {} } = JSON.parse(readFileSync(`${root}/package.json`, 'utf8'));
  return dependencies.react ?? '19.0.0';
}

/** @param {NextOptions} options @returns {import('eslint').Linter.Config[]} */
export function next({ architecture = 'error', ...options }) {
  return [
    ...base(options),
    {
      files: ['**/*.{ts,tsx}'],
      languageOptions: { globals: { ...globals.browser } },
      plugins: { '@next/next': nextPlugin, 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
      settings: { next: { rootDir: options.tsconfigRootDir } },
      rules: {
        ...nextPlugin.configs.recommended.rules,
        ...nextPlugin.configs['core-web-vitals'].rules,
        ...reactHooks.configs.recommended.rules,
        ...jsxA11y.flatConfigs.strict.rules,
        // Les props React ne sont jamais modifiées : Readonly<> partout n'ajouterait que du bruit.
        'sonarjs/prefer-read-only-props': 'off',
        // Une zone qui défile doit se parcourir au clavier (axe : scrollable-region-focusable) : un journal (role="log"),
        // comme le fil d'une session, ou une région nommée (role="region"), comme un tableau qui défile, peut donc prendre le focus
        'jsx-a11y/no-noninteractive-tabindex': [
          'error',
          { tags: [], roles: ['tabpanel', 'log', 'region'], allowExpressionValues: true },
        ],
        // Les segments de route de Next.js ([id], (groupe)) gardent leur syntaxe ; le reste du code est en kebab-case
        'check-file/folder-naming-convention': [
          'error',
          { 'src/app/**/': 'NEXT_JS_APP_ROUTER_CASE', 'src/!(app)/**/': 'KEBAB_CASE' },
        ],
      },
    },
    {
      // Un composant par fichier ; les histoires Storybook n'en définissent pas, elles composent les composants existants
      files: ['src/**/*.tsx'],
      ignores: ['**/*.stories.tsx'],
      plugins: { react },
      // 'detect' appelle context.getFilename, retiré d'ESLint 10 : la version vient du package.json du paquet
      settings: { react: { version: reactVersion(options.tsconfigRootDir) } },
      rules: { 'react/no-multi-comp': [architecture, { ignoreStateless: false }] },
    },
    {
      files: ['src/**/*.{ts,tsx}'],
      plugins: { boundaries },
      settings: {
        'import/resolver': {
          typescript: { alwaysTryTypes: true, project: `${options.tsconfigRootDir}/tsconfig.json` },
        },
        'boundaries/root-path': options.tsconfigRootDir,
        'boundaries/elements': [
          { type: 'app', pattern: 'src/app', partialMatch: false },
          { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
          { type: 'shared-ui', pattern: 'src/shared/ui', partialMatch: false },
          { type: 'shared-components', pattern: 'src/shared/components', partialMatch: false },
          { type: 'shared-layouts', pattern: 'src/shared/layouts', partialMatch: false },
          { type: 'shared-hooks', pattern: 'src/shared/hooks', partialMatch: false },
          { type: 'shared-lib', pattern: 'src/shared/lib', partialMatch: false },
          { type: 'lib', pattern: 'src/lib', partialMatch: false },
        ],
        'boundaries/files': [
          { category: 'story', pattern: '**/*.stories.tsx' },
          { category: 'test', pattern: '**/*.test.{ts,tsx}' },
        ],
      },
      rules: {
        'boundaries/dependencies': [
          architecture,
          {
            default: 'allow',
            policies: [
              {
                from: { element: { type: '!app' } },
                disallow: { to: { element: { type: 'app' } } },
                message: 'Routes (src/app) are never imported: move the code to a feature or to shared.',
              },
              {
                from: { element: { type: 'feature' } },
                disallow: {
                  to: { element: { type: 'feature', captured: { feature: '!{{ from.element.captured.feature }}' } } },
                },
                message:
                  'A feature never imports another feature: the route assembles them, common code goes to shared.',
              },
              {
                from: { element: { types: { anyOf: SHARED } } },
                disallow: { to: { element: { type: 'feature' } } },
                message: 'Shared code (shared, lib) never depends on a feature.',
              },
              {
                from: { element: { type: 'shared-ui' } },
                disallow: {
                  to: { element: { types: { anyOf: SHARED.filter((type) => !['shared-ui', 'lib'].includes(type)) } } },
                },
                message: 'Design system components (shared/ui) depend only on themselves and on lib.',
              },
              {
                from: { element: { types: { anyOf: ['shared-lib', 'shared-hooks', 'lib'] } } },
                disallow: {
                  to: { element: { types: { anyOf: ['shared-ui', 'shared-components', 'shared-layouts'] } } },
                },
                message: 'shared/lib, shared/hooks and lib never depend on components.',
              },
              {
                disallow: { to: { file: { categories: 'story' } } },
                message: 'A Storybook story is never imported.',
              },
            ],
          },
        ],
      },
    },
    {
      // Une mise en page est sans état : elle reçoit ses données en props, l'écran les lit
      files: ['src/**/layouts/**/*.{ts,tsx}'],
      ignores: ['**/*.stories.tsx'],
      rules: {
        'no-restricted-imports': [
          architecture,
          {
            patterns: [
              {
                group: ['@tanstack/react-query', '**/hooks/*', '**/api/*'],
                message: 'A layout is stateless: it receives its data as props, the screen reads them.',
              },
            ],
          },
        ],
      },
    },
    {
      // Cloudflare Pages ne reconnaît un middleware que sous le nom _middleware.ts, que le kebab-case refuse
      files: ['functions/**/_middleware.ts'],
      rules: { 'check-file/filename-naming-convention': 'off' },
    },
  ];
}
