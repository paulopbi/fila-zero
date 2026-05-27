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
import { priorityContent, statusContent } from "#/utils/dictionaries";
import { formatDate } from "#/utils/formatDate";
import TicketDeleteAction from "./ticket-delete-action";
import TicketEditAction from "./ticket-edit-action";

export default function TicketCard({
  id,
  subject,
  created_at,
  description,
  priority,
  status,
  handleDeleteTicket,
}: APIResponseData & {
  handleDeleteTicket: () => void;
}) {
  return (
    <section className="flex flex-col gap-6 min-w-112.5">
      <ReturnLink />
      <HeadingRoute title="Detalhes do Chamado" />

      <Card className="flex flex-col gap-6">
        <CardHeader>
          <CardID>ID: {id}</CardID>
          <CardDate>Criado em: {formatDate(created_at)}</CardDate>
        </CardHeader>

        <CardContent>
          <CardTitle>{subject}</CardTitle>
          <CardDescription className="line-clamp-none">
            {description}
          </CardDescription>
        </CardContent>

        <CardBadges>
          <Badge>{priorityContent[priority]}</Badge>
          <Badge>{statusContent[status]}</Badge>
        </CardBadges>

        <CardFooter className="gap-4">
          <TicketEditAction routeId={id} />
          <TicketDeleteAction handleDeleteTicket={handleDeleteTicket} />
        </CardFooter>
      </Card>
    </section>
  );
}
