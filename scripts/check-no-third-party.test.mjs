// 執行：node --test "scripts/*.test.mjs"
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findThirdParty } from './check-no-third-party.mjs';

test('抓到原本的 Google Fonts 載入方式', () => {
  const html = `<link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo&display=swap" />`;
  assert.equal(findThirdParty(html).length, 3);
});

test('抓到各種自動載入的外部資源', () => {
  const cases = [
    '<link href="https://cdn.example/f.woff2" rel="preload" as="font">',
    '<link rel=stylesheet href=//cdn.example/a.css>',
    '<img src =  "https://cdn.example/a.png">',
    "<IMG SRC='https://cdn.example/b.png'>",
    '<img src="/ok.png" srcset="/ok-2x.png 2x, https://cdn.example/c.png 3x">',
    '<script src="https://cdn.example/a.js"></script>',
    '<iframe src="https://video.example/embed/1"></iframe>',
    '<video poster="https://cdn.example/p.jpg"></video>',
    '<object data="https://cdn.example/x.pdf"></object>',
    '<svg><image href="https://cdn.example/i.png"/></svg>',
    '<svg><use xlink:href="https://cdn.example/s.svg#a"/></svg>',
    '<div style="background:url(https://cdn.example/bg.png)"></div>',
    '@import url("https://cdn.example/x.css");',
    'import("https://cdn.example/m.js")',
  ];
  for (const c of cases) assert.equal(findThirdParty(c).length, 1, c);
});

test('不誤判站內資源與一般連結', () => {
  const html = `<link rel="alternate" hreflang="en" href="https://rexpeng1990.github.io/en/" />
    <link rel="canonical" href="https://rexpeng1990.github.io/" />
    <meta property="og:image" content="https://rexpeng1990.github.io/og.png" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="stylesheet" href="/_astro/Portfolio.css" />
    <a href="https://github.com/RexPeng1990">GitHub</a>
    <a href="mailto:someone@example.com">mail</a>
    <svg><use href="#icon"/></svg>
    <style>@font-face{src:url(/_astro/a.woff2) format('woff2')}</style>`;
  assert.deepEqual(findThirdParty(html), []);
});
