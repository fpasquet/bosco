import { next } from '@bosco/configs/eslint/next';
import { designSystem } from './eslint.design-system.mjs';

// react/no-multi-comp vient de next(), avec les frontières et les mises en page sans état : d'où oneComponentPerFile: false
export default [
  ...next({ tsconfigRootDir: import.meta.dirname, ignores: ['storybook-static/**'] }),
  ...designSystem({ entryPoint: 'src/app/globals.css', oneComponentPerFile: false }),
];
