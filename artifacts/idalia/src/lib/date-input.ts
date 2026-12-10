/**
 * Digitação de datas no formato dd/mm/aaaa.
 */

/** Aplica a máscara dd/mm/aaaa enquanto a pessoa digita ou cola uma data. */
export function maskDateBR(raw: string): string {
  const cleaned = raw.replace(/[.\-\s]/g, "/").replace(/[^\d/]/g, "");
  // "9/" vira "09/" e "09/9/" vira "09/09/": a barra encerra o campo de um dígito.
  const padded = cleaned
    .replace(/^(\d)\//, "0$1/")
    .replace(/^(\d{2})\/(\d)\//, "$1/0$2/");
  const digits = padded.replace(/\D/g, "").slice(0, 8);
  const endsWithSlash = padded.endsWith("/");

  let out = digits.slice(0, 2);
  if (digits.length > 2 || (digits.length === 2 && endsWithSlash)) out += `/${digits.slice(2, 4)}`;
  if (digits.length > 4 || (digits.length === 4 && endsWithSlash)) out += `/${digits.slice(4, 8)}`;
  return out;
}

/** Completa o ano de dois dígitos: "09/09/26" vira "09/09/2026". */
export function expandShortYear(text: string): string {
  return text.replace(/^(\d{2}\/\d{2}\/)(\d{2})$/, "$120$2");
}

/** Converte dd/mm/aaaa em data local à meia-noite; devolve null se a data não existir. */
export function parseDateBR(text: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 1900 || year > 2100) return null;
  const date = new Date(year, month - 1, day);
  const exists =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return exists ? date : null;
}
