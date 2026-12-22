// The caption in the headline picture, in the language you pick.
const LINES = {
  en: ["Then it looks like we can release on Thursday.", "en"],
  ja: ["それなら、木曜日に公開できそうですね。", "ja"],
  "zh-Hans": ["这么说，我们周四应该可以发布。", "zh-Hans"],
  "zh-Hant": ["這麼說，我們週四應該可以發布。", "zh-Hant"],
  vi: ["Vậy thì có vẻ chúng ta có thể phát hành vào thứ Năm.", "vi"],
  ko: ["그러면 목요일에 출시할 수 있을 것 같네요.", "ko"],
  mn: ["Тэгвэл пүрэв гарагт гаргаж болох юм байна.", "mn"],
};
const line = document.querySelector(".caption .line");
for (const b of document.querySelectorAll(".caption button")) b.onclick = () => {
  [line.textContent, line.lang] = LINES[b.value];
  for (const o of document.querySelectorAll(".caption button")) o.setAttribute("aria-pressed", String(o === b));
};

// The Mac film starts by itself, but not for someone who asked for less motion.
if (matchMedia("(prefers-reduced-motion: reduce)").matches) for (const film of document.querySelectorAll("video[autoplay]")) { film.autoplay = false; film.pause(); }
