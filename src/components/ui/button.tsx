export type ButtonVariants =
  | "default"
  | "info"
  | "secondary"
  | "ghost"
  | "destructive"
  | "outline";
type ButtonSizes = "sm" | "md";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariants;
  size?: ButtonSizes;
}

export default function Button({
  children,
  variant = "default",
  size = "sm",
  className,
  ...props
}: ButtonProps) {
  const baseStyles =
    "text-sm font-bold rounded-md transition-colors duration-200";
  const sizes = {
    sm: "py-1 px-2",
    md: "py-1.5 px-4",
  };
  const variants = {
    default: "bg-primary text-background hover:bg-primary/60",
    info: "bg-sky-300 text-sky-900 hover:bg-sky-300/60",
    outline: "border border-muted bg-transparent text-muted",
    secondary: "bg-slate-700 text-slate-200",
    ghost: "bg-transparent hover:bg-slate-700 hover:text-white",
    destructive: "bg-red-300 text-red-900 hover:bg-red-300/60",
  };
  return (
    <button
      className={`${variants[variant]} ${sizes[size]} ${baseStyles} ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
