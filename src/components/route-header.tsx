export default function RouteHeader({ title }: { title: string }) {
  return (
    <div className="py-2">
      <h6 className="text-2xl text-foreground font-bold text-center pb-2 border-b border-border-subtitle/20 tracking-wide">
        {title}
      </h6>
    </div>
  );
}
