type BadgeVariant =
  | "default"
  | "success"
  | "destructive"
  | "secondary"
  | "outline"
  | "ghost";
type BadgeSize = "sm" | "md";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export function Badge({
  children,
  className,
  variant = "default",
  size = "sm",
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 text-sm rounded-full font-medium text-pretty";
  const variants = {
    default: "bg-surface-hover border border-border-subtitle text-foreground",
    secondary: "bg-secondary text-background hover:bg-secondary/50",
    success: "bg-lime-800 text-lime-100",
    destructive: "bg-rose-800 text-rose-100",
    warning: "bg-orange-800 text-orange-100",
    outline: "border border-muted bg-transparent text-muted",
    ghost:
      "bg-transparent hover:bg-primary text-foreground hover:text-background",
  };
  const sizes = {
    sm: "px-3 py-1",
    md: "px-4 py-2",
  };
  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </span>
  );
}
