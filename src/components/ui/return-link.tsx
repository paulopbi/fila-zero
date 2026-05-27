import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export default function ReturnLink({
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const baseStyles =
    "size-10 border border-border-subtitle p-2 rounded-full flex items-center justify-center gap-2 bg-surface text-foreground hover:text-primary hover:scale-[105%] transition-all";
  return (
    <Link to="/" className={`${baseStyles} ${className ?? ""}`} {...props}>
      <ArrowLeft size={20} />
    </Link>
  );
}
