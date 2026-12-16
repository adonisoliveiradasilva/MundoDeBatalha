import { defineConfig } from 'vite';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'MundoDeBatalha';
const productionBase = repoName.endsWith('.github.io') ? '/' : `/${repoName}/`;

export default defineConfig(({ command }) => ({
  base: command === 'build' ? productionBase : '/'
}));
