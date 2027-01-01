import path from 'node:path';

const srcDir = path.resolve(import.meta.dirname, '../src');

export default {
  stories: [
    '../src/**/__stories__/**/*.stories.@(js|jsx|ts|tsx)',
    '../src/**/__stories__/**/*.mdx',
  ],
  addons: ['@storybook/addon-links', '@chromatic-com/storybook', '@storybook/addon-docs', '@storybook/addon-vitest'],

  framework: {
    name: '@storybook/nextjs-vite',
    options: {},
  },

  core: {
    disableTelemetry: true,
  },

  viteFinal: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      tsconfigPaths: true,
      // preview.mjs is outside the tsconfig, so its `@/` imports need the alias too
      alias: { ...config.resolve?.alias, '@': srcDir },
    },
  }),
};
