type BadgeVariant = "default" | "destructive" | "secondary" | "outline";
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
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 text-sm rounded-full font-bold capitalize text-pretty";
  const variants = {
    default: "bg-white text-background",
    destructive: "bg-red-900 text-red-100",
    outline: "border border-muted bg-transparent text-muted",
    secondary: "bg-slate-700 text-slate-200",
  };
  const sizes = {
    sm: "px-3 py-1",
    md: "px-4 py-2",
  };
  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
