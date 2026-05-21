export function Card({ children }: React.ComponentProps<"div">) {
  return (
    <div className="bg-surface border border-border-subtitle px-4 py-8 rounded-md cursor-pointer transition-all duration-100 hover:bg-surface-hover overflow-hidden">
      {children}
    </div>
  );
}

export function CardTitle({ children }: React.ComponentProps<"h2">) {
  return (
    <h2 className="text-2xl text-foreground font-bold text-pretty max-w-[45ch] line-clamp-1">
      {children}
    </h2>
  );
}

export function CardDescription({ children }: React.ComponentProps<"p">) {
  return (
    <p className="text-base lg:text-lg text-muted font-normal text-pretty max-w-[70ch] line-clamp-3">
      {children}
    </p>
  );
}
