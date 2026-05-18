export default function Button({
  children,
  variant = "primary",
  size = "sm",
  className,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
}) {
  const baseStyles = "text-sm font-bold rounded-md";
  const sizes = {
    sm: "py-1 px-2",
    md: "py-2 px-4",
  };
  const variants = {
    primary: "bg-primary text-background",
    ghost: "bg-transparent",
  };
  return (
    <button
      className={`${variants[variant]} ${sizes[size]} ${baseStyles} ${className && className}`}
      {...props}
    >
      {children}
    </button>
  );
}
