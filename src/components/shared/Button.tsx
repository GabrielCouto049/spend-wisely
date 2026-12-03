import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, MouseEventHandler } from "react";

import { Tooltip } from "@base-ui/react/tooltip";

import { cn } from "../../libs/cn";

type ButtonVariant = "destructive" | "ghost" | "primary" | "secondary";

const variantClasses: Record<ButtonVariant, string> = {
  destructive:
    "border-danger-600 bg-danger-600 text-neutral-50 shadow-soft hover:bg-danger-600/90",
  ghost:
    "border-transparent bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950",
  primary:
    "border-base-600 bg-base-600 text-neutral-50 shadow-soft hover:bg-base-600/90",
  secondary:
    "border-border-soft bg-neutral-50 text-neutral-900 hover:bg-neutral-100 hover:text-neutral-950",
};

const disabledClasses: Record<ButtonVariant, string> = {
  destructive: "border-neutral-200 bg-neutral-100 text-neutral-400 shadow-none",
  ghost: "border-transparent bg-transparent text-neutral-400",
  primary: "border-neutral-200 bg-neutral-200 text-neutral-500 shadow-none",
  secondary: "border-border-soft bg-neutral-100 text-neutral-400 shadow-none",
};

type ButtonBaseProps = {
  big?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  variant?: ButtonVariant;
};

type ButtonProps = ButtonBaseProps &
  (
    | {
        ariaLabel: string;
        Icon: LucideIcon;
        text?: never;
        toolTip: string;
      }
    | {
        ariaLabel?: string;
        Icon?: LucideIcon;
        text: string;
        toolTip?: string;
      }
  );

export default function Button({
  ariaLabel,
  big,
  className,
  disabled,
  Icon,
  onClick,
  text,
  toolTip,
  type = "button",
  variant = "primary",
}: ButtonProps) {
  return (
    <Tooltip.Root disabled={disabled}>
      <Tooltip.Trigger
        render={
          <button
            aria-label={ariaLabel}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-inline-gap rounded-sm border px-control-inline py-control-block text-action transition-[background-color,filter,box-shadow,transform] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600 active:scale-98 disabled:cursor-not-allowed disabled:opacity-50",
              big ? "min-h-11 px-control-inline py-control-block" : "min-h-9",
              !text && (big ? "size-11 px-0" : "size-9 px-0"),
              disabled ? disabledClasses[variant] : variantClasses[variant],
              className,
            )}
            disabled={disabled}
            onClick={onClick}
            type={type}
          />
        }
      >
        {Icon && <Icon aria-hidden="true" size={big ? 20 : 18} />}
        {text}
      </Tooltip.Trigger>
      {toolTip && (
        <Tooltip.Portal>
          <Tooltip.Positioner side="top" sideOffset={8}>
            <Tooltip.Popup
              className="max-w-60 rounded-sm bg-neutral-950 px-inline-gap py-badge-inset text-caption text-neutral-50 shadow-soft"
              role="tooltip"
            >
              {toolTip}
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      )}
    </Tooltip.Root>
  );
}
