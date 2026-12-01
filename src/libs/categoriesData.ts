import {
  Building2,
  Car,
  Clapperboard,
  Ellipsis,
  Gift,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  House,
  Landmark,
  Laptop,
  type LucideIcon,
  ReceiptText,
  Repeat,
  ShoppingBag,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";

export type CategoryEntry = {
  Icon: LucideIcon;
  label: string;
};

export const categoryData = {
  expense: {
    bills: { Icon: ReceiptText, label: "Contas e serviços" },
    education: { Icon: GraduationCap, label: "Educação" },
    food: { Icon: UtensilsCrossed, label: "Alimentação" },
    health: { Icon: HeartPulse, label: "Saúde" },
    housing: { Icon: House, label: "Moradia" },
    investments: { Icon: TrendingDown, label: "Investimentos" },
    leisure: { Icon: Clapperboard, label: "Lazer" },
    other: { Icon: Ellipsis, label: "Outros" },
    shopping: { Icon: ShoppingBag, label: "Compras" },
    subscriptions: { Icon: Repeat, label: "Assinaturas" },
    taxes: { Icon: Landmark, label: "Impostos" },
    transport: { Icon: Car, label: "Transporte" },
  } satisfies Record<string, CategoryEntry>,

  income: {
    benefits: { Icon: HeartHandshake, label: "Benefícios" },
    freelance: { Icon: Laptop, label: "Freelance" },
    gifts: { Icon: Gift, label: "Presentes" },
    investments: { Icon: TrendingUp, label: "Investimentos" },
    other: { Icon: Ellipsis, label: "Outros" },
    rent: { Icon: Building2, label: "Aluguéis" },
    salary: { Icon: Wallet, label: "Salário" },
    sales: { Icon: ShoppingCart, label: "Vendas" },
  } satisfies Record<string, CategoryEntry>,
} as const;

export const categoryDefaults = {
  expense: "housing",
  income: "salary",
} as const;
