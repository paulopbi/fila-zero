import { Link, useNavigate } from "@tanstack/react-router";
import { Edit, Trash2 } from "lucide-react";
import type { APIResponseData } from "#/@types";
import { Badge } from "#/components/ui/badge";
import Button from "#/components/ui/button";
import {
  Card,
  CardDate,
  CardDescription,
  CardTitle,
} from "#/components/ui/card";
import ReturnLink from "#/components/ui/return-link";
import { API_ENDPOINT, deleteOneTicket } from "#/services/api";
import { priorityContent, statusContent } from "#/utils/dictionaries";
import { formatDate } from "#/utils/formatDate";

export default function TicketContent({
  id,
  subject,
  created_at,
  description,
  priority,
  status,
}: APIResponseData) {
  const Navigate = useNavigate();

  const deleteTicket = async () => {
    const prompt = window.confirm(
      "Tem certeza que deseja excluir esse chamado ?",
    );

    if (prompt.valueOf()) {
      deleteOneTicket(`${API_ENDPOINT}/tickets/${id}`);
      Navigate({ to: "/" });
      return;
    }
    return;
  };

  return (
    <section className="flex flex-col gap-6 min-w-112.5">
      {/*return*/}
      <div>
        <ReturnLink />
      </div>

      {/*card content*/}
      <Card>
        <article className="flex flex-col gap-4 w-full">
          {/*heading*/}
          <div className="inline-flex flex-col gap-2">
            <CardDate>Data de criação: {formatDate(created_at)}</CardDate>
            <CardTitle>{subject}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>

          {/*badges*/}
          <div className="flex items-center justify-start gap-2 flex-wrap">
            <Badge>{priorityContent[priority]}</Badge>
            <Badge>{statusContent[status]}</Badge>
          </div>

          {/*actions*/}
          <div className="flex flex-wrap items-center justify-between gap-6 w-full">
            {/*edit*/}
            <Button variant="info" size="md" className="flex-1">
              <Link
                to="/editar/$ticketId"
                params={{ ticketId: id }}
                className="cursor-pointer flex items-center justify-center gap-2 size-full"
              >
                Editar <Edit size={20} />
              </Link>
            </Button>

            {/*delete*/}
            <Button
              className="flex-1 cursor-pointer"
              variant="destructive"
              size="md"
              onClick={deleteTicket}
            >
              Excluir <Trash2 size={20} />
            </Button>
          </div>
        </article>
      </Card>
    </section>
  );
}
