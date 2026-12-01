import { Moon, Sun } from "lucide-react";

import { useGlobalStore } from "@/store/useGlobalStore";

import Button from "./shared/Button";

export default function Header() {
  const setTheme = useGlobalStore((state) => state.setTheme);
  const theme = useGlobalStore((state) => state.theme);
  const isDark = theme === "dark";

  return (
    <header className="col-span-2 flex w-full items-center justify-between border-b border-border-soft bg-neutral-50 p-panel-inset shadow-soft">
      <h1 className="text-brand text-neutral-950">Expense Manager</h1>
      <div className="flex items-center gap-inline-gap">
        <Button
          ariaLabel={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
          Icon={isDark ? Sun : Moon}
          onClick={() => setTheme()}
          toolTip={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
          variant="secondary"
        />
      </div>
    </header>
  );
}
