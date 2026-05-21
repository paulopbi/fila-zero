import { Link } from "@tanstack/react-router";
import { EditIcon, Trash } from "lucide-react";
import type { APIResponseData } from "#/@types";
import { Badge } from "#/components/ui/badge";
import Button from "#/components/ui/button";
import { Card, CardDescription, CardTitle } from "#/components/ui/card";
import { priorityContent, statusContent } from "#/utils/dictionaries";

export default function TicketCard({
  id,
  status,
  subject,
  description,
  priority,
}: APIResponseData) {
  return (
    <Card>
      {/*header*/}
      <Link
        to="/ticket/$ticketId"
        params={{ ticketId: id }}
        className="size-full flex flex-col gap-2 mb-6 overflow-hidden"
      >
        <CardTitle>{subject}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </Link>

      {/*badges*/}
      <div className="flex items-center justify-between gap-4 w-full">
        <div className="inline-flex gap-2 items-center justify-start">
          <Badge>{priorityContent[priority]}</Badge>
          <Badge>{statusContent[status]}</Badge>
        </div>

        {/*actions*/}
        <div className="inline-flex gap-2 items-center justify-end">
          <Button variant="info" size="md">
            <EditIcon size={20} />
          </Button>
          <Button variant="destructive" size="md">
            <Trash size={20} />
          </Button>
        </div>
      </div>
    </Card>
  );
}
