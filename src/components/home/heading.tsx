import { Link } from "@tanstack/react-router";
import { Layers2, Plus } from "lucide-react";
import Button from "#/components/ui/button";

export default function Heading() {
  return (
    <header className="flex items-center justify-between gap-4 py-6 border-b border-border-subtitle/20">
      {/*logo*/}
      <span className="inline-flex items-center justify-start gap-2 text-lg text-primary font-bold">
        <Layers2 size={20} /> Fila Zero
      </span>

      {/*action*/}
      <Button size="md" title="Cria um novo chamado">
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
