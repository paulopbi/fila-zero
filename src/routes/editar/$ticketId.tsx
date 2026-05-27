import { createFileRoute, useNavigate } from "@tanstack/react-router";
import EditAction from "#/components/edit/edit-action";
import ErrorContainer from "#/components/error/error-container";
import HeadingRoute from "#/components/route-header";
import Container from "#/components/ui/container";
import FormField from "#/components/ui/formfield";
import ReturnLink from "#/components/ui/return-link";
import { API_ENDPOINT, updateOneTicket } from "#/services/api";

export const Route = createFileRoute("/editar/$ticketId")({
  component: RouteComponent,
  errorComponent: ({ error }) => <ErrorContainer message={error.message} />,
});

function RouteComponent() {
  const { ticketId } = Route.useParams();
  const Navigate = useNavigate();

  const handleEditTicket = async (formData: FormData) => {
    if (!formData) {
      window.alert(
        "Algo deu errado ao processar os dados, tente novamente mais tarde!",
      );
      return;
    }

    const editEndpoint = `${API_ENDPOINT}/tickets/${ticketId}`;
    const data = {
      subject: String(formData.get("subject")),
      description: String(formData.get("description")),
      priority: String(formData.get("priority")),
      status: String(formData.get("status")),
    };

    await updateOneTicket(editEndpoint, data);

    Navigate({ to: "/" });
  };

  return (
    <Container className="grid place-items-center min-h-dvh">
      <div className="w-full max-w-137 mx-auto flex flex-col gap-6">
        <ReturnLink />
        <HeadingRoute title="Editar Chamado" />

        <form action={handleEditTicket}>
          <FormField />
          <EditAction />
        </form>
      </div>
    </Container>
  );
}
