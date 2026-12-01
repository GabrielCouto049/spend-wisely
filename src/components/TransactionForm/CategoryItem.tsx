import type { LucideIcon } from "lucide-react";

import type { Category } from "@/types/Category";

export default function CategoryItem<TCategory extends Category>({
  Icon,
  id,
  label,
  onSelect,
  selected,
}: {
  Icon: LucideIcon;
  id: TCategory;
  label: string;
  onSelect: (value: TCategory) => void;
  selected: Category;
}) {
  return (
    <label
      className="flex cursor-pointer items-center justify-between gap-inline-gap rounded-sm border border-border-soft bg-neutral-50 px-control-inline py-control-block text-body text-neutral-800 transition-colors hover:border-neutral-300 has-checked:border-base-600 has-checked:bg-base-50 has-checked:text-base-950 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-base-600"
      htmlFor={`category-${id}`}
    >
      <div className="flex min-w-0 items-center gap-inline-gap">
        <input
          checked={selected === id}
          className="accent-base-600"
          id={`category-${id}`}
          name="category"
          onChange={() => onSelect(id)}
          type="radio"
          value={id}
        />

        {label}
      </div>

      <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-base-200 text-base-600">
        <Icon aria-hidden="true" size={18} />
      </span>
    </label>
  );
}
