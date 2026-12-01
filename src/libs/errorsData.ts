import type { LucideIcon } from "lucide-react";

import { AlertCircle, Calendar, FileText, Hash } from "lucide-react";

type ErrorEntry = {
  Icon: LucideIcon;
  label: string;
};

export const errorsData = {
  "amount-out-of-range": {
    Icon: AlertCircle,
    label: "Valor fora do limite permitido",
  },
  "date-too-far": {
    Icon: Calendar,
    label: "Data muito distante",
  },
  "empty-title": {
    Icon: FileText,
    label: "Título não informado",
  },
  "excessive-decimal-places": {
    Icon: Hash,
    label: "Quantidade excessiva de casas decimais",
  },
  "invalid-characters": {
    Icon: AlertCircle,
    label: "Título contém caracteres inválidos",
  },
  "unexpected-error": {
    Icon: AlertCircle,
    label: "Não foi possível salvar a transação. Tente novamente.",
  },
} satisfies Record<string, ErrorEntry>;
