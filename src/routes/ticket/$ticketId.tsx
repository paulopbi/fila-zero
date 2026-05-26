import { createFileRoute } from "@tanstack/react-router";
import ErrorContainer from "#/components/error/error-container";
import TicketContent from "#/components/ticket/ticket-content";
import Container from "#/components/ui/container";
import { API_ENDPOINT, getOneTicket } from "#/services/api";

export const Route = createFileRoute("/ticket/$ticketId")({
  component: RouteComponent,
  errorComponent: ({ error }) => <ErrorContainer message={error.message} />,
  loader: ({ params: { ticketId } }) =>
    getOneTicket(`${API_ENDPOINT}/tickets/${ticketId}`),
});

function RouteComponent() {
  const ticketData = Route.useLoaderData();

  return (
    <Container className="grid place-items-center min-h-dvh py-10">
      <TicketContent {...ticketData} />
    </Container>
  );
}
