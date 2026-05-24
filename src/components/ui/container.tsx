interface ContainerProps extends React.ComponentProps<"section"> {}

export default function Container({ children, className }: ContainerProps) {
  const baseStyles = "w-full max-w-[1200px] mx-auto px-4";
  return (
    <section className={`${baseStyles} ${className ?? ""}`}>{children}</section>
  );
}
