import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      // The cross-validation test imports the frontend and mobile validators
      // from outside this package, where node_modules is not installed.
      '@stellar/stellar-sdk': path.resolve(__dirname, 'node_modules/@stellar/stellar-sdk'),
    },
  },
});
