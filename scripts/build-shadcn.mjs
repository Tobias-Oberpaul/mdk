import { build } from 'esbuild';
import {themeInitializationScript} from '@tobiasoberpaul/design-system/theme';
import mdx from '@mdx-js/esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import { resolve,dirname } from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);

await mkdir('examples/shadcn/build', { recursive: true });
await writeFile('examples/shadcn/build/theme-init.js',themeInitializationScript);
await build({
  entryPoints: { app:'examples/shadcn/app.jsx', playground:'examples/playground.jsx' }, outdir: 'examples/shadcn/build',
  bundle: true, format: 'esm', jsx: 'automatic', target: 'es2020',
  define: { 'process.env.NODE_ENV': '"production"' },
  alias: { '@': resolve('examples/shadcn'), '@tobiasoberpaul/mdk': resolve('dist/index.js') }, plugins: [mdx()], logLevel: 'warning',
});
const tokens=await readFile(require.resolve('@tobiasoberpaul/design-system/styles/tokens.css'),'utf8');
const components=(await readFile(require.resolve('@tobiasoberpaul/design-system/styles/components.css'),'utf8')).replace('@import "./tokens.css";',tokens);
const css = await postcss([tailwindcss('./examples/shadcn/tailwind.config.cjs')]).process(
  (await readFile('examples/shadcn/styles.css', 'utf8')).replace('@import "@tobiasoberpaul/design-system/styles/components.css";', components), { from: 'examples/shadcn/styles.css' },
);
await writeFile('examples/shadcn/build/styles.css', css.css);
console.log('shadcn/ui integration built: /examples/shadcn/');
