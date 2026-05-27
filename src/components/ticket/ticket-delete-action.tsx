import { Trash2 } from "lucide-react";
import Button from "#/components/ui/button";

interface TicketDeleteActionProps {
  handleDeleteTicket: () => void;
}

export default function TicketDeleteAction({
  handleDeleteTicket,
}: TicketDeleteActionProps) {
  return (
    <Button
      className="flex-1 cursor-pointer"
      variant="destructive"
      size="md"
      onClick={handleDeleteTicket}
    >
      Excluir <Trash2 size={20} />
    </Button>
  );
}
