import { Link } from "@tanstack/react-router";
import { Info } from "lucide-react";
import type { APIResponseData } from "#/@types";
import { Badge } from "#/components/ui/badge";
import Button from "#/components/ui/button";
import { Card, CardDescription, CardTitle } from "#/components/ui/card";
import { priorityContent, statusContent } from "#/utils/dictionaries";

export default function HomeCard({
  id,
  status,
  subject,
  description,
  priority,
}: APIResponseData) {
  return (
    <article className="flex flex-col gap-8 my-8">
      <Card>
        {/*top*/}
        <div className="flex flex-col gap-2 mb-4">
          <span
            className="w-fit text-commentary text-sm"
            title="identificador do chamado"
          >
            {id}
          </span>
          <CardTitle>{subject}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>

        {/*middle*/}
        <div className="flex items-center justify-between gap-4 w-full">
          <div className="inline-flex gap-2 items-center justify-start">
            <Badge variant="outline">{priorityContent[priority]}</Badge>
            <Badge variant="outline">{statusContent[status]}</Badge>
          </div>

          {/*actions*/}
          <Link to="/ticket/$ticketId" params={{ ticketId: id }}>
            <Button
              size="md"
              className="flex items-center justify-center gap-2 cursor-pointer"
              title="Clique para ver mais informações"
            >
              Mais detalhes <Info size={20} />
            </Button>
          </Link>
        </div>
      </Card>
    </article>
  );
}
