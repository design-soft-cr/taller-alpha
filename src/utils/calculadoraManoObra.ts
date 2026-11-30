/** Interpreta separadores decimales y de miles sin aceptar notación exponencial. */
export function parseAmount(raw: string): number | null {
  const text = raw.trim();
  if (!text || text.length > 256 || /[^0-9., ]/.test(text)) return null;
  const dots = (text.match(/\./g) ?? []).length;
  const commas = (text.match(/,/g) ?? []).length;
  let decimal = "";
  let grouping = "";

  if (dots && commas) {
    decimal = text.lastIndexOf(".") > text.lastIndexOf(",") ? "." : ",";
    grouping = decimal === "." ? "," : ".";
    if ((decimal === "." ? dots : commas) !== 1) return null;
  } else if (dots || commas) {
    const separator = dots ? "." : ",";
    const parts = text.split(separator);
    if (parts.length > 2) grouping = separator;
    else if (parts[1].length === 3 && parts[0] !== "0") grouping = separator;
    else decimal = separator;
  }

  const decimalParts = decimal ? text.split(decimal) : [text];
  if (decimalParts.length !== (decimal ? 2 : 1)) return null;
  const [integer, fraction] = decimalParts;
  if (decimal && (!fraction || !/^\d+$/.test(fraction))) return null;
  const hasSpaces = integer.includes(" ");
  if (hasSpaces && grouping) return null;
  const separator = hasSpaces ? " " : grouping;
  const groups = separator ? integer.split(separator) : [integer];
  if (!groups[0] || !/^\d+$/.test(groups[0])) return null;
  if (separator && (groups[0].length > 3 || groups.slice(1).some((part) => part.length !== 3 || !/^\d+$/.test(part)))) return null;
  const value = Number(groups.join("") + (decimal ? `.${fraction}` : ""));
  return Number.isFinite(value) ? value : null;
}

export function calculate(expenses: number, hours: number, margin: number, serviceHours?: number): { cost: number; price: number; service?: number } | null {
  if (![expenses, hours, margin].every(Number.isFinite) || expenses <= 0 || hours <= 0 || margin < 0 || margin >= 100 || (serviceHours !== undefined && (!Number.isFinite(serviceHours) || serviceHours <= 0))) return null;
  const cost = expenses / hours;
  const price = cost / (1 - margin / 100);
  const service = serviceHours === undefined ? undefined : price * serviceHours;
  if (![cost, price, ...(service === undefined ? [] : [service])].every(Number.isFinite)) return null;
  return { cost, price, service };
}
