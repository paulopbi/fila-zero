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
    "text-sm font-bold rounded-md transition-colors duration-200 flex gap-2 items-center justify-center";
  const sizes = {
    sm: "py-1 px-2",
    md: "py-1.5 px-4",
  };
  const variants = {
    default: "bg-primary text-background hover:bg-primary/50",
    secondary: "bg-secondary text-background hover:bg-secondary/50",
    info: "bg-sky-300 text-sky-900 hover:bg-sky-300/60",
    outline: "border border-muted bg-transparent text-muted",
    ghost:
      "bg-transparent hover:bg-primary text-foreground hover:text-background",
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
