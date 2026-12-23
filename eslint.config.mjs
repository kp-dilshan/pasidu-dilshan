import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

export default defineConfig([
  globalIgnores(['.next/**', 'next-env.d.ts', '.migration-backup/**', '.npm-cache/**']),
  ...nextVitals,
  ...nextTypeScript,
]);
