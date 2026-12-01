import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

export const APP_CURRENCY = "BRL";
export const APP_LOCALE = "pt-BR";

const currencyFormatter = new Intl.NumberFormat(APP_LOCALE, {
  currency: APP_CURRENCY,
  style: "currency",
});

const dateFormatter = new Intl.DateTimeFormat(APP_LOCALE);

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatDate(value: Date): string {
  return dateFormatter.format(value);
}

export function formatMonth(month: string): string {
  const formatted = format(parseISO(`${month}-01`), "MMM/yy", {
    locale: ptBR,
  });

  return formatted.replace(/^./, (letter) => letter.toUpperCase());
}



export {ptBR} from "date-fns/locale";