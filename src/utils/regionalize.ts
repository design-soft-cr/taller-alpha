import type { MarketContent } from "../i18n/markets";

type RegionalData = Pick<MarketContent, "demo" | "vocabulary"> & { name: string; currency: string };

function matchCase(source: string, replacement: string): string {
  if (source === source.toLocaleUpperCase("es")) return replacement.toLocaleUpperCase("es");
  if (source[0] === source[0]?.toLocaleUpperCase("es")) return replacement[0].toLocaleUpperCase("es") + replacement.slice(1);
  return replacement;
}

function parseAmount(value: string): number {
  const lastDot = value.lastIndexOf(".");
  const lastComma = value.lastIndexOf(",");
  const last = Math.max(lastDot, lastComma);
  const decimals = last >= 0 && value.length - last - 1 !== 3 ? value.slice(last + 1) : "";
  const integer = decimals ? value.slice(0, last) : value;
  return Number(integer.replace(/[.,]/g, "") + (decimals ? `.${decimals}` : ""));
}

export function regionalizeText(text: string, market: RegionalData): string {
  const { demo } = market;
  let result = text.replace(/(?<![\p{L}])(?:US)?\$(?=\s*\d)/gu, "US$").replace(/₡\s*([\d]+(?:[.,]\d+)*)/g, (_, amount: string) => demo.moneySymbol + (parseAmount(amount) * demo.moneyFactor).toLocaleString(demo.numberLocale, { minimumFractionDigits: demo.moneyDecimals, maximumFractionDigits: demo.moneyDecimals }));
  result = result.replace(/\bCRC\b/g, market.currency)
    .replace(/BTR-482/gi, demo.licensePlate)
    .replace(/Heredia|Escazú/gi, demo.city)
    .replace(/Costa Rica/gi, match => matchCase(match, market.name))
    .replace(/SINPE(?:\s+Móvil)?/gi, match => matchCase(match, demo.bankTransfer))
    .replace(/(?:\d+(?:[.,]\d+)?\s*%\s*(?:de(?:l)?\s*)?)?\bIVA\b(?:\s*(?:del?\s*)?\d+(?:[.,]\d+)?\s*%)?/gi, match => matchCase("IVA", demo.taxLabel))
    .replace(/(facturación electrónica)\s+4\.4/gi, "$1")
    .replace(/(?:códigos?\s+)?CABYS/gi, "códigos de producto")
    .replace(/XML\s+fiscal/gi, "documento")
    .replace(/Hacienda/gi, "la autoridad fiscal");
  for (const [from, to] of market.vocabulary) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result.replace(new RegExp(`(?<![\\p{L}])${escaped}(?![\\p{L}])`, "giu"), match => matchCase(match, to));
  }
  return result;
}

// Conserva el HTML original, excepto los nodos y atributos visibles permitidos.
export function regionalizeHtml(html: string, market: RegionalData): string {
  const voids = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const stack: { name: string; blocked: boolean }[] = [];
  // Cada alternativa consume caracteres distintos: sin repeticiones anidadas que puedan
  // disparar el tiempo de ejecución. `script` y `style` se capturan enteros y no se tocan.
  const tokens = /<!--[\s\S]*?(?:-->|$)|<(script|style)\b(?:"[^"]*"|'[^']*'|[^<>"'])*>[\s\S]*?<\/\1\s*>|<![^<>]*>|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^<>"'])*>|[^<]+|</gi;
  return html.replace(tokens, (token: string, rawElement?: string) => {
    if (rawElement) return token;
    if (!token.startsWith("<")) return stack.at(-1)?.blocked ? token : regionalizeText(token, market);
    const close = token.match(/^<\/([\w:.-]+)/);
    if (close) {
      let index = stack.length - 1;
      while (index >= 0 && stack[index].name !== close[1].toLowerCase()) index--;
      if (index >= 0) stack.length = index;
      return token;
    }
    const open = token.match(/^<([a-zA-Z][\w:.-]*)/);
    if (!open) return token;
    const name = open[1].toLowerCase();
    const attributes = token.slice(open[0].length).matchAll(/\s+([^\s=/>]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/g);
    const protectedElement = Array.from(attributes).some(attribute => attribute[1].toLowerCase() === "data-no-localize");
    const blocked = Boolean(stack.at(-1)?.blocked) || name === "head" || name === "script" || name === "style" || protectedElement;
    let output = token;
    if (!blocked) output = token.replace(/(\s+)([^\s=/>]+)(\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/g, (attribute, space: string, attrName: string, assignment: string | undefined) => {
      if (!assignment || !/^(?:alt|aria-label|title|placeholder)$/i.test(attrName)) return attribute;
      return space + attrName + assignment.replace(/^(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)$/, (_, prefix: string, value: string) => {
        const quote = value[0] === '"' || value[0] === "'" ? value[0] : "";
        return prefix + quote + regionalizeText(quote ? value.slice(1, -1) : value, market) + quote;
      });
    });
    if (!voids.has(name) && !/\/>$/.test(token)) stack.push({ name, blocked });
    return output;
  });
}
