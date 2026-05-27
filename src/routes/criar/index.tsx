import { createFileRoute, useNavigate } from "@tanstack/react-router";
import CreateAction from "#/components/create/create-action";
import HeadingRoute from "#/components/route-header";
import Container from "#/components/ui/container";
import FormField from "#/components/ui/formfield";
import ReturnLink from "#/components/ui/return-link";
import { API_ENDPOINT, createTicket } from "#/services/api";

export const Route = createFileRoute("/criar/")({
  component: RouteComponent,
});

function RouteComponent() {
  const Navigate = useNavigate();

  const handleCreateTicket = async (formData: FormData) => {
    if (!formData) {
      window.alert(
        "Algo deu errado ao processar os dados, tente novamente mais tarde!",
      );
      return;
    }

    const createEndpoint = `${API_ENDPOINT}/tickets`;
    const data = {
      subject: String(formData.get("subject")),
      description: String(formData.get("description")),
      priority: String(formData.get("priority")),
      status: String(formData.get("status")),
    };

    await createTicket(createEndpoint, data);

    Navigate({ to: "/" });
  };

  return (
    <Container className="grid place-items-center min-h-dvh">
      <div className="w-full max-w-137 mx-auto flex flex-col gap-6">
        <ReturnLink />
        <HeadingRoute title="Criar Chamado" />

        <form action={handleCreateTicket}>
          <FormField />
          <CreateAction />
        </form>
      </div>
    </Container>
  );
}
