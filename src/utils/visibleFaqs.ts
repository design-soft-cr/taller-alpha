export interface VisibleFaq {
  question: string;
  answer: string;
}

// Solo se eliminan delimitadores emparejados; los caracteres dentro de palabras se conservan.
function plainText(value: string): string {
  return value
    .replace(/!?\[([^\]\n]*)\]\([^\)\n]*\)/g, "$1")
    .replace(/`+([^`\n]+)`+/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/(^|[^\p{L}\p{N}_*])\*([^\s*](?:[^*\n]*[^\s*])?)\*(?![\p{L}\p{N}_])/gu, "$1$2")
    .replace(/(^|[^\p{L}\p{N}_])__([^\s_](?:[^_\n]*[^\s_])?)__(?![\p{L}\p{N}_])/gu, "$1$2")
    .replace(/(^|[^\p{L}\p{N}_])_([^\s_](?:[^_\n]*[^\s_])?)_(?![\p{L}\p{N}_])/gu, "$1$2")
    .replace(/\\([\\`*_[\]{}()#+.!>-])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function getVisibleFaqs(body: string | undefined): VisibleFaq[] {
  if (!body) return [];

  const items: VisibleFaq[] = [];
  let inSection = false;
  let question = "";
  let answer: string[] = [];
  let comment = false;
  let htmlTag = "";
  let fence = "";

  const finish = () => {
    const text = plainText(answer.join(" "));
    if (question && text) items.push({ question: plainText(question), answer: text });
    question = "";
    answer = [];
  };

  for (const originalLine of body.split(/\r?\n/)) {
    let line = originalLine;
    // Los comentarios pueden comenzar o terminar a mitad de una línea.
    let visible = "";
    while (line) {
      if (comment) {
        const end = line.indexOf("-->");
        if (end === -1) { line = ""; break; }
        comment = false;
        line = line.slice(end + 3);
      } else {
        const start = line.indexOf("<!--");
        if (start === -1) { visible += line; break; }
        visible += line.slice(0, start);
        comment = true;
        line = line.slice(start + 4);
      }
    }
    line = visible;

    if (htmlTag) {
      if (new RegExp(`</${htmlTag}\\s*>`, "i").test(line)) htmlTag = "";
      continue;
    }
    const htmlStart = line.match(/^\s{0,3}<([a-z][\w-]*)(?:\s|>|\/)/i);
    if (htmlStart) {
      const tag = htmlStart[1].toLowerCase();
      if (!/\/>\s*$/.test(line) && !new RegExp(`</${tag}\\s*>`, "i").test(line) && !/^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(tag)) htmlTag = tag;
      continue;
    }

    const fenceMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = "";
      continue;
    }
    if (fence) continue;

    const heading = line.match(/^\s{0,3}(#{1,6})(?:\s+|$)(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2].replace(/\s+#+\s*$/, "").trim();
      if (inSection && level <= 2) { finish(); break; }
      if (!inSection && level === 2 && /preguntas frecuentes|frequently asked questions/i.test(title)) {
        inSection = true;
      } else if (inSection) {
        finish();
        if (level === 3) question = title;
      }
      continue;
    }
    if (inSection && question) answer.push(line.replace(/^\s*(?:[-+*]|\d+[.)])\s+/, ""));
  }
  finish();
  return items;
}
