import type { APIResponseData } from "#/@types";
import CardHomeAction from "#/components/home/home-card-action";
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
import { priorityContent, statusContent } from "#/utils/dictionaries";
import { formatDate } from "#/utils/formatDate";

export default function HomeCard({
  id,
  status,
  subject,
  description,
  priority,
  created_at,
}: APIResponseData) {
  return (
    <Card className="flex flex-col gap-4 mb-8">
      <CardHeader>
        <CardID>{id}</CardID>
        <CardDate>{formatDate(created_at)}</CardDate>
      </CardHeader>

      <CardContent>
        <CardTitle className="max-w-none">{subject}</CardTitle>
        <CardDescription className="max-w-none">{description}</CardDescription>
      </CardContent>

      <CardBadges>
        <Badge variant="outline">{priorityContent[priority]}</Badge>
        <Badge variant="outline">{statusContent[status]}</Badge>
      </CardBadges>

      <CardFooter className="mt-2">
        <CardHomeAction routeId={id} />
      </CardFooter>
    </Card>
  );
}
