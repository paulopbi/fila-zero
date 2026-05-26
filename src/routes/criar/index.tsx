import { createFileRoute, useNavigate } from "@tanstack/react-router";
import CreateAction from "#/components/create/create-action";
import HeadingRoute from "#/components/heading-route";
import Container from "#/components/ui/container";
import FormField from "#/components/ui/formfield";
import ReturnLink from "#/components/ui/return-link";
import { API_ENDPOINT, createTicket } from "#/services/api";

export const Route = createFileRoute("/criar/")({
  component: RouteComponent,
});

function RouteComponent() {
  const Navigate = useNavigate();

  const handleSubmit = async (formData: FormData) => {
    if (!formData) return;

    const data = {
      subject: String(formData.get("subject")),
      description: String(formData.get("description")),
      priority: String(formData.get("priority")),
      status: String(formData.get("status")),
    };

    await createTicket(`${API_ENDPOINT}/tickets`, data);

    Navigate({ to: "/" });
  };

  return (
    <Container className="grid place-items-center min-h-dvh">
      <div className="w-full max-w-1/2 mx-auto flex flex-col gap-6">
        {/*return*/}
        <ReturnLink className="size-fit" />

        {/*heading title*/}
        <HeadingRoute title="Criar Chamado" />

        {/*form*/}
        <form action={handleSubmit}>
          {/*edit form*/}
          <FormField />
          {/*submit*/}
          <CreateAction />
        </form>
      </div>
    </Container>
  );
}
