import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: 'src/**/*.ts',
  outDir: 'dist',
  format: ['esm'],
  platform: 'node',
  target: 'node24',
  tsconfig: 'tsconfig.app.json',
  unbundle: true,
  shims: true,
  logLevel: "warn",
})
