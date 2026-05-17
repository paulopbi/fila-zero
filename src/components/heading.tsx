import { Link } from "@tanstack/react-router";

export default function Heading() {
  return (
    <header className="pb-4 border-b border-neutral-800 flex items-center justify-between gap-4">
      <span className="text-white text-xl font-bold">Fila_Zero</span>

      <Link to="/criar" className="link-button-primary">
        Novo Chamado
      </Link>
    </header>
  );
}
