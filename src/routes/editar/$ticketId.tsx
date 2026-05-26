import { createFileRoute, useNavigate } from "@tanstack/react-router";
import EditAction from "#/components/edit/edit-action";
import ErrorContainer from "#/components/error/error-container";
import HeadingRoute from "#/components/heading-route";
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

  const editTicket = async (formData: FormData) => {
    const data = {
      subject: String(formData.get("subject")),
      description: String(formData.get("description")),
      priority: String(formData.get("priority")),
      status: String(formData.get("status")),
    };

    await updateOneTicket(`${API_ENDPOINT}/tickets/${ticketId}`, data);

    Navigate({ to: "/" });
  };
  return (
    <Container className="grid place-items-center min-h-dvh">
      <div className="w-full max-w-1/2 mx-auto flex flex-col gap-4">
        {/*return*/}
        <ReturnLink className="size-fit" />

        {/*heading title*/}
        <HeadingRoute title="Editar Chamado" />

        <form action={editTicket}>
          {/*create form*/}
          <FormField />
          {/*submit*/}
          <EditAction />
        </form>
      </div>
    </Container>
  );
}
