import { defineConfig } from 'lint-staged/config';

export default defineConfig({
  '**/*.{ts,tsx,js,html,css,json,yml,md}': 'prettier -w',
  '**/*.{ts,tsx}': 'eslint --fix',
});
