import { defineConfig } from 'tsdown';

export default defineConfig({
  platform: 'neutral',
  entry: ['./src/index.ts', './src/providers/i18n/routing.tsx'],
  format: ['esm'],

  dts: true,
  exports: false,
  clean: true,
  unbundle: true,
  checks: {
    //With unbundle: true, the module level directive is already preserved.
    moduleLevelDirective: false,
  },

  css: {
    inject: true,
  },

  outputOptions: {
    codeSplitting: true,
  },

  copy: [
    {
      from: 'dist/styles/media.css',
      to: 'dist/',
    },
    {
      from: 'dist/providers/theme/theme.css',
      to: 'dist/',
    },
  ],
});
