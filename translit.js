// Узбекский: латиница → кириллица (для переключателя «Кирилл»). Правила по алфавиту 1995 года:
// o‘ → ў, g‘ → ғ, sh → ш, ch → ч, yo → ё (но yo‘ → йў), yu → ю, ya → я, ye → е, e в начале слова и после гласной → э,
// тутуқ белгиси ’ → ъ, ts в -tsiya/-tsion → ц, h → ҳ, q → қ, x → х. Бренды и адреса остаются латиницей.
(function () {
  const KEEP = /(SUPER AYIQ|Instagram|Telegram|Facebook|@superayiq|Cobalt|Nexia|Gentra|Spark|Damas|https?:\/\/\S+)/g;
  const LOWER = { a: "а", b: "б", c: "с", d: "д", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", w: "в", x: "х", y: "й", z: "з" };
  const VOWELS = "aeiouAEIOUаеиоуэюяёўАЕИОУЭЮЯЁЎ";
  const APOS_OG = "‘'ʻ`"; // знак у o‘ и g‘
  const isLetter = (ch) => !!ch && /\p{L}/u.test(ch);
  const upper = (s) => s.toUpperCase();

  function word(text) {
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const low = ch.toLowerCase();
      const isUp = ch !== low;
      const next = text[i + 1] || "";
      const nextLow = next.toLowerCase();
      const after = text[i + 2] || "";
      const prev = text[i - 1] || "";
      const put = (cyr) => { out += isUp ? (isLetter(next) && next === next.toUpperCase() && next !== next.toLowerCase() ? upper(cyr) : upper(cyr[0]) + cyr.slice(1)) : cyr; };
      // o‘ и g‘
      if ((low === "o" || low === "g") && APOS_OG.includes(next) && next !== "") {
        out += low === "o" ? (isUp ? "Ў" : "ў") : (isUp ? "Ғ" : "ғ");
        i += 1;
        continue;
      }
      // тутуқ белгиси
      if (ch === "’" || ch === "ʼ") { out += "ъ"; continue; }
      // -tsiya, -tsion: ц
      if (low === "t" && nextLow === "s" && /^i(ya|on)/i.test(text.slice(i + 2, i + 5))) { out += isUp ? "Ц" : "ц"; i += 1; continue; }
      if (low === "s" && nextLow === "h") { put("ш"); i += 1; continue; }
      if (low === "c" && nextLow === "h") { put("ч"); i += 1; continue; }
      if (low === "y") {
        if (nextLow === "o" && !APOS_OG.includes(after)) { put("ё"); i += 1; continue; }
        if (nextLow === "u") { put("ю"); i += 1; continue; }
        if (nextLow === "a") { put("я"); i += 1; continue; }
        if (nextLow === "e") { put("е"); i += 1; continue; }
      }
      if (low === "e") {
        const start = !isLetter(prev) || prev === "’" || prev === "ʼ";
        const afterVowel = prev && VOWELS.includes(prev);
        out += (start || afterVowel) ? (isUp ? "Э" : "э") : (isUp ? "Е" : "е");
        continue;
      }
      if (LOWER[low]) { out += isUp ? upper(LOWER[low]) : LOWER[low]; continue; }
      out += ch;
    }
    return out;
  }

  function toCyrillic(text) {
    const source = String(text ?? "");
    let result = "";
    let last = 0;
    source.replace(KEEP, (match, _g, offset) => {
      result += word(source.slice(last, offset)) + match;
      last = offset + match.length;
      return match;
    });
    return result + word(source.slice(last));
  }

  window.HR_TRANSLIT = { toCyrillic };
})();
