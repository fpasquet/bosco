import { next } from '@bosco/configs/eslint/next';
import { designSystem } from './eslint.design-system.mjs';

// Organisation (un composant par fichier, frontières, mises en page sans état) en avertissement le temps de la refonte
// des fonctionnalités ; react/no-multi-comp vient de next(), d'où oneComponentPerFile: false ici
export default [
  ...next({ tsconfigRootDir: import.meta.dirname, ignores: ['storybook-static/**'], architecture: 'warn' }),
  ...designSystem({ entryPoint: 'src/app/globals.css', oneComponentPerFile: false }),
];
