import { useNavigate } from "@tanstack/react-router";
import type { APIResponseData } from "#/@types";
import HeadingRoute from "#/components/route-header";
import { Badge } from "#/components/ui/badge";

import {
  Card,
  CardBadges,
  CardContent,
  CardDate,
  CardDescription,
  CardFooter,
  CardHeader,
  CardID,
  CardTitle,
} from "#/components/ui/card";
import ReturnLink from "#/components/ui/return-link";
import { API_ENDPOINT, deleteOneTicket } from "#/services/api";
import { priorityContent, statusContent } from "#/utils/dictionaries";
import { formatDate } from "#/utils/formatDate";
import TicketDeleteAction from "./ticket-delete-action";
import TicketEditAction from "./ticket-edit-action";

export default function TicketContent({
  id,
  subject,
  created_at,
  description,
  priority,
  status,
}: APIResponseData) {
  const Navigate = useNavigate();

  const handleDelete = async () => {
    const prompt = window.confirm(
      "Tem certeza que deseja excluir esse chamado ?",
    );

    if (prompt.valueOf()) {
      await deleteOneTicket(`${API_ENDPOINT}/tickets/${id}`);
      Navigate({ to: "/" });
      return;
    }
    return;
  };

  return (
    <section className="flex flex-col gap-6 min-w-112.5">
      <ReturnLink />
      <HeadingRoute title="Detalhes do Chamado" />

      <Card className="flex flex-col gap-6">
        <CardHeader>
          <CardID>ID: {id}</CardID>
          <CardDate>Criado em: {formatDate(created_at)}</CardDate>
        </CardHeader>

        {/*middle*/}
        <CardContent>
          <CardTitle>{subject}</CardTitle>
          <CardDescription className="line-clamp-none">
            {description}
          </CardDescription>

          <CardBadges className="mt-2">
            <Badge>{priorityContent[priority]}</Badge>
            <Badge>{statusContent[status]}</Badge>
          </CardBadges>
        </CardContent>

        <CardFooter className="gap-4">
          <TicketEditAction routeId={id} />
          <TicketDeleteAction handleDelete={handleDelete} />
        </CardFooter>
      </Card>
    </section>
  );
}
