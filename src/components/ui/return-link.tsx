import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export default function ReturnLink({
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const baseStyles =
    "border p-2 rounded-full inline-flex items-center justify-center gap-2 bg-surface text-foreground hover:text-primary transition-colors";
  return (
    <Link to="/" className={`${baseStyles} ${className ?? ""}`} {...props}>
      <ArrowLeft size={20} />
    </Link>
  );
}
