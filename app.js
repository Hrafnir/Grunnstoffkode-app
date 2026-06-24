"use strict";

const elements = [
  { n: 1, s: "H", name: "Hydrogen", mass: "1,008" },
  { n: 2, s: "He", name: "Helium", mass: "4,0026" },
  { n: 3, s: "Li", name: "Litium", mass: "6,94" },
  { n: 4, s: "Be", name: "Beryllium", mass: "9,0122" },
  { n: 5, s: "B", name: "Bor", mass: "10,81" },
  { n: 6, s: "C", name: "Karbon", mass: "12,011" },
  { n: 7, s: "N", name: "Nitrogen", mass: "14,007" },
  { n: 8, s: "O", name: "Oksygen", mass: "15,999" },
  { n: 9, s: "F", name: "Fluor", mass: "18,998" },
  { n: 10, s: "Ne", name: "Neon", mass: "20,180" },
  { n: 11, s: "Na", name: "Natrium", mass: "22,990" },
  { n: 12, s: "Mg", name: "Magnesium", mass: "24,305" },
  { n: 13, s: "Al", name: "Aluminium", mass: "26,982" },
  { n: 14, s: "Si", name: "Silisium", mass: "28,085" },
  { n: 15, s: "P", name: "Fosfor", mass: "30,974" },
  { n: 16, s: "S", name: "Svovel", mass: "32,06" },
  { n: 17, s: "Cl", name: "Klor", mass: "35,45" },
  { n: 18, s: "Ar", name: "Argon", mass: "39,948" },
  { n: 19, s: "K", name: "Kalium", mass: "39,098" },
  { n: 20, s: "Ca", name: "Kalsium", mass: "40,078" },
  { n: 21, s: "Sc", name: "Scandium", mass: "44,956" },
  { n: 22, s: "Ti", name: "Titan", mass: "47,867" },
  { n: 23, s: "V", name: "Vanadium", mass: "50,942" },
  { n: 24, s: "Cr", name: "Krom", mass: "51,996" },
  { n: 25, s: "Mn", name: "Mangan", mass: "54,938" },
  { n: 26, s: "Fe", name: "Jern", mass: "55,845" },
  { n: 27, s: "Co", name: "Kobolt", mass: "58,933" },
  { n: 28, s: "Ni", name: "Nikkel", mass: "58,693" },
  { n: 29, s: "Cu", name: "Kobber", mass: "63,546" },
  { n: 30, s: "Zn", name: "Sink", mass: "65,38" },
  { n: 31, s: "Ga", name: "Gallium", mass: "69,723" },
  { n: 32, s: "Ge", name: "Germanium", mass: "72,630" },
  { n: 33, s: "As", name: "Arsen", mass: "74,922" },
  { n: 34, s: "Se", name: "Selen", mass: "78,971" },
  { n: 35, s: "Br", name: "Brom", mass: "79,904" },
  { n: 36, s: "Kr", name: "Krypton", mass: "83,798" },
  { n: 37, s: "Rb", name: "Rubidium", mass: "85,468" },
  { n: 38, s: "Sr", name: "Strontium", mass: "87,62" },
  { n: 39, s: "Y", name: "Yttrium", mass: "88,906" },
  { n: 40, s: "Zr", name: "Zirkonium", mass: "91,224" },
  { n: 41, s: "Nb", name: "Niob", mass: "92,906" },
  { n: 42, s: "Mo", name: "Molybden", mass: "95,95" },
  { n: 43, s: "Tc", name: "Technetium", mass: "98" },
  { n: 44, s: "Ru", name: "Ruthenium", mass: "101,07" },
  { n: 45, s: "Rh", name: "Rhodium", mass: "102,91" },
  { n: 46, s: "Pd", name: "Palladium", mass: "106,42" },
  { n: 47, s: "Ag", name: "Sølv", mass: "107,87" },
  { n: 48, s: "Cd", name: "Kadmium", mass: "112,41" },
  { n: 49, s: "In", name: "Indium", mass: "114,82" },
  { n: 50, s: "Sn", name: "Tinn", mass: "118,71" },
  { n: 51, s: "Sb", name: "Antimon", mass: "121,76" },
  { n: 52, s: "Te", name: "Tellur", mass: "127,60" },
  { n: 53, s: "I", name: "Jod", mass: "126,90" },
  { n: 54, s: "Xe", name: "Xenon", mass: "131,29" },
  { n: 55, s: "Cs", name: "Cesium", mass: "132,91" },
  { n: 56, s: "Ba", name: "Barium", mass: "137,33" },
  { n: 57, s: "La", name: "Lantan", mass: "138,91" },
  { n: 58, s: "Ce", name: "Cerium", mass: "140,12" },
  { n: 59, s: "Pr", name: "Praseodym", mass: "140,91" },
  { n: 60, s: "Nd", name: "Neodym", mass: "144,24" },
  { n: 61, s: "Pm", name: "Promethium", mass: "145" },
  { n: 62, s: "Sm", name: "Samarium", mass: "150,36" },
  { n: 63, s: "Eu", name: "Europium", mass: "151,96" },
  { n: 64, s: "Gd", name: "Gadolinium", mass: "157,25" },
  { n: 65, s: "Tb", name: "Terbium", mass: "158,93" },
  { n: 66, s: "Dy", name: "Dysprosium", mass: "162,50" },
  { n: 67, s: "Ho", name: "Holmium", mass: "164,93" },
  { n: 68, s: "Er", name: "Erbium", mass: "167,26" },
  { n: 69, s: "Tm", name: "Thulium", mass: "168,93" },
  { n: 70, s: "Yb", name: "Ytterbium", mass: "173,05" },
  { n: 71, s: "Lu", name: "Lutetium", mass: "174,97" },
  { n: 72, s: "Hf", name: "Hafnium", mass: "178,49" },
  { n: 73, s: "Ta", name: "Tantal", mass: "180,95" },
  { n: 74, s: "W", name: "Wolfram", mass: "183,84" },
  { n: 75, s: "Re", name: "Rhenium", mass: "186,21" },
  { n: 76, s: "Os", name: "Osmium", mass: "190,23" },
  { n: 77, s: "Ir", name: "Iridium", mass: "192,22" },
  { n: 78, s: "Pt", name: "Platina", mass: "195,08" },
  { n: 79, s: "Au", name: "Gull", mass: "196,97" },
  { n: 80, s: "Hg", name: "Kvikksølv", mass: "200,59" },
  { n: 81, s: "Tl", name: "Tallium", mass: "204,38" },
  { n: 82, s: "Pb", name: "Bly", mass: "207,2" },
  { n: 83, s: "Bi", name: "Vismut", mass: "208,98" },
  { n: 84, s: "Po", name: "Polonium", mass: "209" },
  { n: 85, s: "At", name: "Astat", mass: "210" },
  { n: 86, s: "Rn", name: "Radon", mass: "222" },
  { n: 87, s: "Fr", name: "Francium", mass: "223" },
  { n: 88, s: "Ra", name: "Radium", mass: "226" },
  { n: 89, s: "Ac", name: "Actinium", mass: "227" },
  { n: 90, s: "Th", name: "Thorium", mass: "232,04" },
  { n: 91, s: "Pa", name: "Protactinium", mass: "231,04" },
  { n: 92, s: "U", name: "Uran", mass: "238,03" },
  { n: 93, s: "Np", name: "Neptunium", mass: "237" },
  { n: 94, s: "Pu", name: "Plutonium", mass: "244" },
  { n: 95, s: "Am", name: "Americium", mass: "243" },
  { n: 96, s: "Cm", name: "Curium", mass: "247" },
  { n: 97, s: "Bk", name: "Berkelium", mass: "247" },
  { n: 98, s: "Cf", name: "Californium", mass: "251" },
  { n: 99, s: "Es", name: "Einsteinium", mass: "252" },
  { n: 100, s: "Fm", name: "Fermium", mass: "257" },
  { n: 101, s: "Md", name: "Mendelevium", mass: "258" },
  { n: 102, s: "No", name: "Nobelium", mass: "259" },
  { n: 103, s: "Lr", name: "Lawrencium", mass: "266" },
  { n: 104, s: "Rf", name: "Rutherfordium", mass: "267" },
  { n: 105, s: "Db", name: "Dubnium", mass: "268" },
  { n: 106, s: "Sg", name: "Seaborgium", mass: "269" },
  { n: 107, s: "Bh", name: "Bohrium", mass: "270" },
  { n: 108, s: "Hs", name: "Hassium", mass: "277" },
  { n: 109, s: "Mt", name: "Meitnerium", mass: "278" },
  { n: 110, s: "Ds", name: "Darmstadtium", mass: "281" },
  { n: 111, s: "Rg", name: "Røntgenium", mass: "282" },
  { n: 112, s: "Cn", name: "Copernicium", mass: "285" },
  { n: 113, s: "Nh", name: "Nihonium", mass: "286" },
  { n: 114, s: "Fl", name: "Flerovium", mass: "289" },
  { n: 115, s: "Mc", name: "Moscovium", mass: "290" },
  { n: 116, s: "Lv", name: "Livermorium", mass: "293" },
  { n: 117, s: "Ts", name: "Tenness", mass: "294" },
  { n: 118, s: "Og", name: "Oganesson", mass: "294" }
];

const bySymbol = new Map(elements.map((element) => [element.s.toLowerCase(), element]));
const input = document.querySelector("#phrase");
const preserveSpaces = document.querySelector("#preserveSpaces");
const uppercaseCode = document.querySelector("#uppercaseCode");
const statusEl = document.querySelector("#status");
const outputEl = document.querySelector("#tileOutput");
const numberCodeEl = document.querySelector("#numberCode");
const copyButton = document.querySelector("#copyText");
const downloadButton = document.querySelector("#downloadPng");
const wordListEl = document.querySelector("#wordList");
const wordSummaryEl = document.querySelector("#wordSummary");
const wordSearch = document.querySelector("#wordSearch");
const languageTabs = document.querySelectorAll(".tab");

let activeLanguage = "no";

input.value = "Kos";

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/æ/gi, "ae")
    .replace(/ø/gi, "o")
    .replace(/å/gi, "a");
}

function tokenizeWord(word) {
  const normalized = normalizeText(word).toLowerCase();
  const memo = new Map();

  function walk(index) {
    if (index === normalized.length) return { score: 0, tokens: [] };
    if (memo.has(index)) return memo.get(index);

    let best = null;
    for (const length of [1, 2]) {
      const chunk = normalized.slice(index, index + length);
      const element = bySymbol.get(chunk);
      if (!element) continue;

      const next = walk(index + length);
      if (!next) continue;

      const candidate = {
        score: next.score + (length === 1 ? 3 : 1),
        tokens: [element, ...next.tokens]
      };

      if (!best || candidate.score > best.score) best = candidate;
    }

    memo.set(index, best);
    return best;
  }

  return walk(0);
}

function encode(value) {
  const parts = value.match(/[A-Za-zÆØÅæøå]+|\s+|[^A-Za-zÆØÅæøå\s]+/g) || [];
  const lines = [[]];
  const failures = [];

  for (const part of parts) {
    if (/^\s+$/.test(part)) {
      if (part.includes("\n")) lines.push([]);
      else if (preserveSpaces.checked) lines.at(-1).push({ type: "space" });
      continue;
    }

    if (/^[A-Za-zÆØÅæøå]+$/.test(part)) {
      const result = tokenizeWord(part);
      if (!result) {
        failures.push(part);
      } else {
        result.tokens.forEach((element) => lines.at(-1).push({ type: "element", element }));
      }
      continue;
    }

    failures.push(part);
  }

  return { lines: lines.filter((line) => line.length > 0), failures };
}

function makeTile(element) {
  const tile = document.createElement("article");
  tile.className = "element-tile";
  tile.innerHTML = `
    <div class="atomic-number">${element.n}</div>
    <div class="symbol">${element.s}</div>
    <div class="element-name">${element.name}</div>
    <div class="atomic-mass">${element.mass}</div>
  `;
  return tile;
}

function render() {
  const value = input.value.trim();
  const encoded = encode(value);
  outputEl.innerHTML = "";

  const elementTokens = encoded.lines.flat().filter((token) => token.type === "element");
  const hasOutput = elementTokens.length > 0 && encoded.failures.length === 0;
  copyButton.disabled = !hasOutput;
  downloadButton.disabled = !hasOutput;

  if (!value) {
    statusEl.className = "status";
    statusEl.textContent = "Skriv inn tekst for å lage en kode.";
    numberCodeEl.textContent = "";
    outputEl.innerHTML = '<div class="placeholder">Resultatet vises her.</div>';
    return;
  }

  if (encoded.failures.length > 0) {
    statusEl.className = "status error";
    statusEl.textContent = `Ikke mulig å kode: ${encoded.failures.join(", ")}. Bruk bokstaver som kan settes sammen av grunnstoffsymboler.`;
    numberCodeEl.textContent = "";
    outputEl.innerHTML = '<div class="placeholder">Endre teksten for å få en gyldig grunnstoffkode.</div>';
    return;
  }

  statusEl.className = "status ok";
  statusEl.textContent = "Teksten kan skrives med grunnstoffer.";
  numberCodeEl.textContent = elementTokens.map((token) => token.element.n).join(",");

  encoded.lines.forEach((line) => {
    const row = document.createElement("div");
    row.className = "tile-line";
    line.forEach((token) => {
      if (token.type === "space") {
        const gap = document.createElement("span");
        gap.className = "word-gap";
        row.append(gap);
      } else {
        row.append(makeTile(token.element));
      }
    });
    outputEl.append(row);
  });
}

function getWordTokens(word) {
  const result = tokenizeWord(word);
  if (!result) return null;
  return {
    word,
    symbols: result.tokens.map((element) => element.s).join(" "),
    numbers: result.tokens.map((element) => element.n).join(",")
  };
}

function sortWords(words) {
  return words.sort((a, b) => a.word.length - b.word.length || a.word.localeCompare(b.word, "nb"));
}

function getValidWords(language) {
  const rawWords = (wordBank[language] || "").trim().split(/\s+/);
  const uniqueWords = [...new Set(rawWords.map((word) => word.trim()).filter(Boolean))];
  return sortWords(uniqueWords.map(getWordTokens).filter(Boolean));
}

function addWord(word) {
  const current = input.value;
  const separator = current.length === 0 || /\s$/.test(current) ? "" : " ";
  input.value = `${current}${separator}${word}`;
  input.focus();
  render();
}

function renderWordList() {
  const query = normalizeText(wordSearch.value.trim()).toLowerCase();
  const words = getValidWords(activeLanguage).filter((entry) => {
    return !query || normalizeText(entry.word).toLowerCase().includes(query);
  });

  wordListEl.innerHTML = "";
  const languageName = activeLanguage === "no" ? "norske" : "engelske";
  wordSummaryEl.textContent = `${words.length} ${languageName} ord, sortert etter antall bokstaver og alfabetisk innen hver lengde. Klikk et ord for å legge det til i teksten.`;

  if (words.length === 0) {
    wordListEl.innerHTML = '<div class="placeholder">Ingen ord i lista matcher søket.</div>';
    return;
  }

  const groups = new Map();
  words.forEach((entry) => {
    const key = entry.word.length;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  });

  groups.forEach((entries, length) => {
    const section = document.createElement("section");
    section.className = "word-group";
    section.innerHTML = `<h3>${length} bokstaver</h3>`;

    const grid = document.createElement("div");
    grid.className = "word-grid";
    entries.forEach((entry) => {
      const button = document.createElement("button");
      button.className = "word-chip";
      button.type = "button";
      button.title = `${entry.word}: ${entry.symbols} / ${entry.numbers}`;
      button.innerHTML = `<strong>${entry.word}</strong><span>${entry.symbols} | ${entry.numbers}</span>`;
      button.addEventListener("click", () => addWord(entry.word));
      grid.append(button);
    });

    section.append(grid);
    wordListEl.append(section);
  });
}

function getExportText() {
  const encoded = encode(input.value.trim());
  const tokens = encoded.lines.flat().filter((token) => token.type === "element");
  const symbols = tokens.map((token) => uppercaseCode.checked ? token.element.s.toUpperCase() : token.element.s).join(" ");
  const numbers = tokens.map((token) => token.element.n).join(",");
  return `Grunnstoffkode\nTekst: ${input.value.trim()}\nSymboler: ${symbols}\nAtomnummer: ${numbers}`;
}

async function copyText() {
  await navigator.clipboard.writeText(getExportText());
  statusEl.className = "status ok";
  statusEl.textContent = "Tekstkode kopiert.";
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function drawCenteredText(ctx, text, x, y, maxWidth, size, weight, color) {
  ctx.font = `${weight} ${size}px Inter, Arial, sans-serif`;
  while (ctx.measureText(text).width > maxWidth && size > 9) {
    size -= 1;
    ctx.font = `${weight} ${size}px Inter, Arial, sans-serif`;
  }
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
}

function downloadPng() {
  const encoded = encode(input.value.trim());
  const lines = encoded.lines;
  const tile = 156;
  const gap = 18;
  const space = 42;
  const padding = 42;
  const header = 78;
  const lineWidths = lines.map((line) => {
    const itemWidths = line.map((token) => token.type === "space" ? space : tile);
    return itemWidths.reduce((sum, width) => sum + width, 0) + Math.max(0, line.length - 1) * gap;
  });
  const width = Math.max(760, Math.max(...lineWidths) + padding * 2);
  const height = header + padding + lines.length * tile + Math.max(0, lines.length - 1) * gap;
  const canvas = document.createElement("canvas");
  const ratio = window.devicePixelRatio || 1;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);

  ctx.fillStyle = "#fffaf2";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#16201d";
  ctx.font = "800 30px Inter, Arial, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Grunnstoffkode", padding, 46);
  ctx.font = "700 17px Inter, Arial, sans-serif";
  ctx.fillStyle = "#65706b";
  ctx.fillText(numberCodeEl.textContent, padding, 70);

  lines.forEach((line, lineIndex) => {
    let x = padding;
    const y = header + lineIndex * (tile + gap);

    line.forEach((token) => {
      if (token.type === "space") {
        x += space + gap;
        return;
      }

      const element = token.element;
      roundedRect(ctx, x, y, tile, tile, 2);
      ctx.fillStyle = "#0e2c2c";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#cc3f3a";
      ctx.stroke();

      ctx.fillStyle = "#ffd8d0";
      ctx.font = "800 18px Inter, Arial, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(String(element.n), x + 14, y + 28);

      drawCenteredText(ctx, element.s, x + tile / 2, y + 92, tile - 24, 58, 950, "#ff736d");
      drawCenteredText(ctx, element.name, x + tile / 2, y + 126, tile - 18, 18, 800, "#fff7ec");
      drawCenteredText(ctx, element.mass, x + tile / 2, y + 146, tile - 18, 13, 600, "#d6e8df");
      x += tile + gap;
    });
  });

  const link = document.createElement("a");
  link.download = "grunnstoffkode.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

input.addEventListener("input", render);
preserveSpaces.addEventListener("change", render);
uppercaseCode.addEventListener("change", render);
copyButton.addEventListener("click", copyText);
downloadButton.addEventListener("click", downloadPng);
wordSearch.addEventListener("input", renderWordList);
languageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeLanguage = tab.dataset.language;
    languageTabs.forEach((other) => other.classList.toggle("active", other === tab));
    renderWordList();
  });
});

render();
renderWordList();
