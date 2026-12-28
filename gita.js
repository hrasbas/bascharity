// Auto-first Gita JS loader & cache (no manual verse copying required)
window.GITA_JS_CACHE = window.GITA_JS_CACHE || {};
window.GITA_JS_MIRRORS = [
  "https://cdn.jsdelivr.net/gh/gita/gita@master/data/verses.json",
  "https://raw.githubusercontent.com/gita/gita@master/data/verses.json"
];

window.saveGitaChapterToJsCache = function (chapter, verses) {
  try {
    window.GITA_JS_CACHE[Number(chapter)] = verses;
    localStorage.setItem("bas_gita_ch_v1_" + Number(chapter), JSON.stringify(verses));
  } catch {}
};

window.readGitaChapterFromJsCache = function (chapter) {
  const ch = Number(chapter);
  if (Array.isArray(window.GITA_JS_CACHE[ch]) && window.GITA_JS_CACHE[ch].length) {
    return window.GITA_JS_CACHE[ch];
  }
  try {
    const raw = localStorage.getItem("bas_gita_ch_v1_" + ch);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      window.GITA_JS_CACHE[ch] = parsed;
      return parsed;
    }
  } catch {}
  return null;
};
