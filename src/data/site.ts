// 個人資料與介面文字。要改自我介紹、聯絡方式，改這裡就好。
export type Lang = 'zh' | 'en';
export type T = Record<Lang, string>;

export const profile = {
  name: 'Rex Peng',
  // 求職用信箱，也是網站上唯一的聯絡方式（GitHub 連結已拿掉）；要換可以換成別的信箱，但不要留空
  email: 'rexpeng1990@gmail.com',
  location: { zh: '台灣', en: 'Taiwan' } as T,
  intro: {
    zh: '我是 Rex，資訊工程系畢業，當過約一年的軟體工程師，以前寫過 Python 爬蟲和一些小工具。現在和 AI 一起開發，能跨過更多技術門檻，把重複、麻煩的事做成實際能用的工具。這裡放的是近一兩年的作品。',
    en: 'I am Rex. I have a computer science degree, worked as a software engineer for about a year, and have written Python scrapers and small tools. Now I build with AI, which gets me past more technical hurdles and lets me turn repetitive, tedious tasks into tools that actually work. Here are my projects from the past year or two.',
  } as T,
};

export const ui = {
  htmlLang: { zh: 'zh-Hant-TW', en: 'en' } as T,
  ogLocale: { zh: 'zh_TW', en: 'en_US' } as T,
  // 分享預覽圖上的那一句話；改了這裡要執行 scripts/make-og-image.ps1 重新產生圖，否則建置會失敗
  shareLine: {
    zh: '和 AI 一起開發，把重複、麻煩的事做成實際能用的工具。',
    en: 'Building with AI to turn repetitive, tedious tasks into tools that actually work.',
  } as T,
  title: { zh: 'Rex Peng 的作品集', en: 'Rex Peng — Portfolio' } as T,
  switchLabel: { zh: 'English', en: '中文' } as T,
  switchHref: { zh: '/en/', en: '/' } as T,
  // 首頁頂端導覽列；文字用一般用語，太空感只放在視覺上
  navLabel: { zh: '主要導覽', en: 'Main navigation' } as T,
  nav: {
    work: { zh: '作品', en: 'Work' },
    contact: { zh: '聯絡', en: 'Contact' },
  } as Record<'work' | 'contact', T>,
  orbitLabel: { zh: '作品分類', en: 'Project groups' } as T,
  orbitHint: { zh: '點一顆衛星，跳到那一類作品', en: 'Pick a satellite to jump to that group' } as T,
  // 每個專案唯一的入口（首頁的專案名稱不是連結）
  detailCta: { zh: '看說明與互動展示', en: 'See details and demo' } as T,
  // 按下入口後全畫面火箭發射的讀取畫面
  launching: { zh: '載入中…', en: 'Loading…' } as T,
  // 數量：英文單數另外一句，免得出現「1 items」
  projectCount: { zh: '{n} 個專案', en: '{n} projects' } as T,
  projectCountOne: { zh: '{n} 個專案', en: '{n} project' } as T,
  writeMe: { zh: '寫信給我', en: 'Email me' } as T,
  copyEmail: { zh: '複製 Email', en: 'Copy email' } as T,
  copied: { zh: '已複製信箱', en: 'Email address copied' } as T,
  copyFailed: { zh: '無法自動複製，已幫你選取信箱，請按複製', en: 'Could not copy automatically; the address is selected, so copy it yourself' } as T,
  // 第一次打開展示時的提示卡（內容在 demoTips.ts）
  tipsTitle: { zh: '可以先試試', en: 'Things to try' } as T,
  tipsDismiss: { zh: '知道了', en: 'Got it' } as T,
  // 404 頁（網址打錯時）：中英並列在同一頁
  notFoundTitle: { zh: '這一頁迷失在太空了', en: 'This page drifted off into space' } as T,
  notFoundText: {
    zh: '找不到你要的頁面，可能是網址打錯，或頁面已經搬走。',
    en: "We couldn't find that page. The address may be mistyped, or the page has moved.",
  } as T,
  notFoundHome: { zh: '回作品集首頁', en: 'Back to the portfolio' } as T,
  // 每頁最前面的「跳到主要內容」，給鍵盤與讀屏使用者跳過導覽
  skipToMain: { zh: '跳到主要內容', en: 'Skip to main content' } as T,
  // 詳細頁底部的上一個／下一個專案（頭尾循環）
  pagerLabel: { zh: '上一個與下一個專案', en: 'Previous and next project' } as T,
  prevProject: { zh: '上一個專案', en: 'Previous project' } as T,
  nextProject: { zh: '下一個專案', en: 'Next project' } as T,
  // 互動展示是固定高度的視窗，內容比視窗高時才顯示這個提示
  demoScrollHint: { zh: '視窗內可以上下捲動', en: 'Scroll inside the window' } as T,
  // 可捲動的展示視窗給鍵盤與讀屏用的名稱
  demoWindowLabel: { zh: '互動展示視窗', en: 'Demo window' } as T,
  // 會一直動的背景（星星、軌道、太空站）可以停下來（WCAG 2.2.2）
  pauseMotion: { zh: '暫停動畫', en: 'Pause animations' } as T,
  playMotion: { zh: '播放動畫', en: 'Play animations' } as T,
  contact: { zh: '聯絡我', en: 'Get in touch' } as T,
  contactText: {
    zh: '正在找新的工作機會。大部分專案是私人 repo，想看程式碼或實際操作，寫信給我就能安排。',
    en: 'I am looking for my next role. Most of these projects are in private repos; email me if you would like to see the code or a live walkthrough.',
  } as T,
  back: { zh: '← 回到作品集', en: '← Back to portfolio' } as T,
  why: { zh: '要解決的問題', en: 'The problem' } as T,
  does: { zh: '解決方式', en: 'The solution' } as T,
  guide: { zh: '畫面上有什麼', en: 'What you are looking at' } as T,
  limits: { zh: '還沒做完的部分', en: 'Not done yet' } as T,
  demo: { zh: '互動展示', en: 'Interactive demo' } as T,
  demoDisclaimer: {
    zh: '僅為簡易互動展示，無法展示真實功能。',
    en: 'A simple interactive demo only; it cannot show the real features.',
  } as T,
  otherProjects: { zh: '其他專案', en: 'Other projects' } as T,
  publicRepo: { zh: '看原始碼', en: 'View source' } as T,
  // 詳細頁標題旁的狀態吊牌
  statusOngoing: { zh: '持續更新中', en: 'Actively updated' } as T,
  statusDone: { zh: '已完成', en: 'Complete' } as T,
};
