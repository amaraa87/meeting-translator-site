// The caption in the headline picture, in the language you pick.
const LINES = {
  en: ["Then it looks like we can release on Thursday.", "en"],
  ja: ["それなら、木曜日に公開できそうですね。", "ja"],
  mn: ["Тэгвэл пүрэв гарагт гаргаж болох юм байна.", "mn"],
};
const line = document.querySelector(".caption .line");
for (const b of document.querySelectorAll(".caption button")) b.onclick = () => {
  [line.textContent, line.lang] = LINES[b.value];
  for (const o of document.querySelectorAll(".caption button")) o.setAttribute("aria-pressed", String(o === b));
};
