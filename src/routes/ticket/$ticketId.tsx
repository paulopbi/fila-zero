import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type { APIResponseData } from "#/@types";
import ErrorContainer from "#/components/error/error-container";
import TicketCard from "#/components/ticket/ticket-card";
import Container from "#/components/ui/container";
import { API_ENDPOINT, deleteOneTicket, getOneTicket } from "#/services/api";

export const Route = createFileRoute("/ticket/$ticketId")({
  component: RouteComponent,
  errorComponent: ({ error }) => <ErrorContainer message={error.message} />,
  loader: ({ params: { ticketId } }) =>
    getOneTicket<APIResponseData>(`${API_ENDPOINT}/tickets/${ticketId}`),
});

function RouteComponent() {
  const ticketData = Route.useLoaderData();
  const Navigate = useNavigate();

  const handleDeleteTicket = async () => {
    const prompt = window.confirm(
      "Tem certeza que deseja excluir esse chamado ?",
    );

    if (prompt.valueOf()) {
      const deleteEndpoint = `${API_ENDPOINT}/tickets/${ticketData.id}`;
      await deleteOneTicket(deleteEndpoint);

      Navigate({ to: "/" });
      return;
    }
    return;
  };

  return (
    <Container className="grid place-items-center min-h-dvh py-10">
      <TicketCard {...ticketData} handleDeleteTicket={handleDeleteTicket} />
    </Container>
  );
}
