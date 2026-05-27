import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Button from "#/components/ui/button";

export default function HomeCardAction({ routeId }: { routeId: string }) {
  return (
    <Button size="md" title="Clique para ver mais informações">
      <Link
        to="/ticket/$ticketId"
        params={{ ticketId: routeId }}
        className="flex items-center justify-center gap-2"
      >
        Ver Mais <ArrowUpRight size={20} />
      </Link>
    </Button>
  );
}
