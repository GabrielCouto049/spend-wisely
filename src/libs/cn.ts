// ARQUIVO FEITO POR IA

import { extendTailwindMerge } from "tailwind-merge";

const spacing = [
  "badge-inset",
  "inline-gap",
  "label-control",
  "control-block",
  "heading-gap",
  "control-inset",
  "control-inline",
  "cell-inset",
  "card-inset",
  "panel-inset",
  "group-gap",
  "section-gap",
  "page-inset",
  "shell-inset",
];

const typography = [
  "text-page-title",
  "text-highlight-value",
  "text-section-title",
  "text-brand",
  "text-body",
  "text-nav-link",
  "text-action",
  "text-label",
  "text-caption",
  "text-amount",
];

export const cn = extendTailwindMerge({
  extend: {
    classGroups: { "font-size": typography },
    theme: { spacing },
  },
});
