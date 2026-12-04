// @ts-check
import { defineConfig } from 'astro/config';

// 部署在 GitHub Pages 的使用者網站：https://rexpeng1990.github.io
// 若改放在其他 repo（例如 portfolio），把 base 改成 '/portfolio'。
export default defineConfig({
  site: 'https://rexpeng1990.github.io',
  base: '/',
});
