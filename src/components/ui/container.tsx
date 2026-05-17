export default function Container({
  children,
  className = "",
}: React.ComponentProps<"section">) {
  const baseStyles = "w-full max-w-[1000px] mx-auto px-4";
  return <section className={`${baseStyles} ${className}`}>{children}</section>;
}
