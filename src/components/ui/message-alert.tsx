interface MessageAlertProps extends React.ComponentProps<"span"> {
  variant?: "danger" | "info" | "warning";
}

export function MessageAlert({
  variant = "danger",
  children,
  className,
  ...props
}: MessageAlertProps) {
  const baseStyles =
    "px-4 py-3 rounded-md w-full inline-block font-bold text-center text-balance text-sm md:text-base";
  const variants = {
    danger: "bg-red-200 text-red-900",
    info: "bg-blue-200 text-blue-900",
    warning: "bg-yellow-100 text-yellow-900",
  };
  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </span>
  );
}
