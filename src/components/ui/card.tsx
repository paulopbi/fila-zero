export function Card({ children }: React.ComponentProps<"div">) {
  return (
    <div className="bg-surface border border-border-subtitle px-4 py-8 rounded-md transition-all overflow-hidden">
      {children}
    </div>
  );
}

export function CardTitle({ children }: React.ComponentProps<"h2">) {
  return (
    <h2 className="text-2xl text-primary font-bold text-pretty max-w-[45ch] line-clamp-1">
      {children}
    </h2>
  );
}

export function CardDescription({ children }: React.ComponentProps<"p">) {
  return (
    <p className="text-sm md:text-base text-foreground font-normal text-pretty max-w-[80ch] line-clamp-3">
      {children}
    </p>
  );
}
