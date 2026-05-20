import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import Button from "#/components/ui/button";

export default function Heading() {
  return (
    <header className="flex items-center justify-between gap-4 py-6 border-b border-foreground/65">
      {/*logo*/}
      <span className="text-white text-xl font-semibold">Fila Zero</span>

      {/*action*/}
      <Button variant="default" size="md" title="Cria um novo chamado">
        <Link
          to="/criar"
          className="flex items-center justify-center gap-2 size-full"
        >
          Novo <Plus size={20} />{" "}
        </Link>
      </Button>
    </header>
  );
}
