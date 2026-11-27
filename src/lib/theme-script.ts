export const STORAGE_KEY = "theme-v2";
export const SCHEMES = ["tokyonight", "kanagawa", "rosepine", "dawn"] as const;
export const ACCENTS = ["red", "orange", "yellow", "green", "teal", "cyan", "blue", "indigo", "purple", "pink"] as const;

/**
 * Runs in <head> before first paint so a saved theme never flashes.
 * Keep in sync with `read()` and `apply()` in ./theme.ts.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement,s=JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"null")||{},S=${JSON.stringify(SCHEMES)},A=${JSON.stringify(ACCENTS)};var f=S.indexOf(s.scheme)>-1?s.scheme:(matchMedia("(prefers-color-scheme: light)").matches?"dawn":"tokyonight");d.dataset.scheme=f;if(A.indexOf(s.accent)>-1)d.style.setProperty("--accent","var(--"+s.accent+")")}catch(e){}})()`;
