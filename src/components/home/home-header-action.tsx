import { Link } from "@tanstack/react-router";
import { PlusCircle } from "lucide-react";
import Button from "#/components/ui/button";

export default function HomeHeaderAction() {
  return (
    <Button size="md">
      <Link to="/criar" className="flex items-center justify-center gap-2">
        Novo <PlusCircle size={20} />{" "}
      </Link>
    </Button>
  );
}
