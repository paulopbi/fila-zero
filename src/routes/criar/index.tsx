import { createFileRoute } from "@tanstack/react-router";
import Button from "#/components/ui/button";
import Container from "#/components/ui/container";
import {
  FormField,
  FormFieldInput,
  FormFieldLabel,
  FormFieldOption,
  FormFieldSelect,
  FormFieldTextarea,
} from "#/components/ui/formfield";

export const Route = createFileRoute("/criar/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Container className="flex flex-col items-center justify-center gap-4 min-h-dvh">
      <div className="w-full">
        {/*heading*/}
        <h2 className="text-center text-xl font-bold pb-2 border-b border-neutral-700 max-w-[300px] mx-auto mb-4">
          Crie Um Chamado
        </h2>

        {/*form*/}
        <form className="max-w-[500px] mx-auto">
          {/*title*/}
          <FormField>
            <FormFieldLabel htmlFor="subject">Título</FormFieldLabel>
            <FormFieldInput
              placeholder="O notebook da contabilidade não liga..."
              id="subject"
            />
          </FormField>

          {/*description*/}
          <FormField>
            <FormFieldLabel htmlFor="description">Descrição</FormFieldLabel>
            <FormFieldTextarea
              id="description"
              placeholder="O que aconteceu? Explique o 'bug' aqui..."
              rows={6}
            />
          </FormField>

          {/*priority*/}
          <FormField>
            <FormFieldLabel htmlFor="priority">Prioridade</FormFieldLabel>
            <FormFieldSelect id="priority" defaultValue="">
              <option value="" disabled hidden>
                Selecione a gravidade...
              </option>
              <FormFieldOption value="low">Baixa</FormFieldOption>
              <FormFieldOption value="medium">Média</FormFieldOption>
              <FormFieldOption value="high">Alta</FormFieldOption>
            </FormFieldSelect>
          </FormField>

          {/*status*/}
          <FormField>
            <FormFieldLabel htmlFor="status">Status</FormFieldLabel>
            <FormFieldSelect id="status" defaultValue="">
              <option value="" disabled hidden>
                Qual o status atual ?
              </option>
              <FormFieldOption value="done">Finalizado</FormFieldOption>
              <FormFieldOption value="in_progress">
                Não Íniciado
              </FormFieldOption>
            </FormFieldSelect>
          </FormField>

          {/*submit button*/}
          <Button type="submit" className="w-full" size="md">
            Enviar
          </Button>
        </form>
      </div>
    </Container>
  );
}
