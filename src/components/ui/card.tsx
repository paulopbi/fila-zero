export function Card({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const baseStyles =
    "bg-surface border border-border-subtitle p-5 rounded-md transition-all overflow-hidden";
  return (
    <div className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className,
  ...props
}: React.ComponentProps<"h2">) {
  const baseStyles =
    "text-2xl text-primary font-bold text-pretty max-w-[45ch] line-clamp-2";
  return (
    <h2 className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </h2>
  );
}

export function CardDescription({
  children,
  className,
  ...props
}: React.ComponentProps<"p">) {
  const baseStyles =
    "text-sm md:text-base text-foreground font-normal text-pretty max-w-[80ch] line-clamp-5";
  return (
    <p className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </p>
  );
}

export function CardDate({
  children,
  className,
  ...props
}: React.ComponentProps<"span">) {
  const baseStyles = "text-muted text-sm";
  return (
    <span className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </span>
  );
}

export function CardID({
  children,
  className,
  ...props
}: React.ComponentProps<"span">) {
  const baseStyles = "text-muted text-sm";
  return (
    <span className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </span>
  );
}

export function CardHeader({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const baseStyles = "flex items-center justify-between gap-4";
  return (
    <div className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </div>
  );
}

export function CardContent({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const baseStyles = "flex flex-col gap-2";
  return (
    <div className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </div>
  );
}

export function CardBadges({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const baseStyles = "flex flex-wrap items-center justify-start gap-2";

  return (
    <div className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const baseStyles = "flex flex-wrap items-center justify-start gap-2";
  return (
    <div className={`${baseStyles} ${className ?? ""}`} {...props}>
      {children}
    </div>
  );
}
