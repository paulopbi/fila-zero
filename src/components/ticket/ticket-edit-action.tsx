import { Link } from "@tanstack/react-router";
import { Edit } from "lucide-react";
import Button from "#/components/ui/button";

interface TicketEditActionProps {
  routeId: string;
}

export default function TicketEditAction({ routeId }: TicketEditActionProps) {
  return (
    <Button variant="info" size="md" className="flex-1">
      <Link
        to="/editar/$ticketId"
        params={{ ticketId: routeId }}
        className="cursor-pointer flex items-center justify-center gap-2 size-full"
      >
        Editar <Edit size={20} />
      </Link>
    </Button>
  );
}
