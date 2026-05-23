import { cn } from "@/lib/utils"
import type { ButtonHTMLAttributes } from "react"

type Variant = "primary" | "secondary" | "ghost" | "danger"
type Size = "sm" | "md"

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}

export default function Button({
  className,
  variant = "secondary",
  size = "md",
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 font-medium transition active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-50",
        size === "sm" ? "h-9 text-sm" : "h-11 text-sm",
        variant === "primary" &&
          "border-[color:var(--line)] bg-[color:var(--fg)] text-[color:var(--bg)] shadow-[0_8px_0_rgba(0,0,0,0.25)] hover:brightness-110 active:shadow-[0_3px_0_rgba(0,0,0,0.2)]",
        variant === "secondary" &&
          "border-[color:var(--line)] bg-[color:var(--panel)] text-[color:var(--fg)] shadow-[0_8px_0_rgba(0,0,0,0.25)] hover:bg-[color:var(--panel-2)] active:shadow-[0_3px_0_rgba(0,0,0,0.2)]",
        variant === "ghost" &&
          "border-transparent bg-transparent text-[color:var(--muted)] hover:border-[color:var(--line)] hover:bg-[color:var(--panel)] hover:text-[color:var(--fg)] shadow-none",
        variant === "danger" &&
          "border-[color:var(--line)] bg-[color:var(--danger)] text-[color:var(--danger-ink)] shadow-[0_8px_0_rgba(0,0,0,0.25)] hover:brightness-110 active:shadow-[0_3px_0_rgba(0,0,0,0.2)]",
        className,
      )}
      {...props}
    />
  )
}

