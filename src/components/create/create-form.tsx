import {
  FormField,
  FormFieldInput,
  FormFieldLabel,
  FormFieldOption,
  FormFieldSelect,
  FormFieldTextarea,
} from "#/components/ui/formfield";

export default function CreateForm() {
  return (
    <section className="flex flex-col gap-5">
      {/*title*/}
      <FormField>
        <FormFieldLabel htmlFor="subject">Título</FormFieldLabel>
        <FormFieldInput
          required
          minLength={3}
          placeholder="O notebook da contabilidade não liga..."
          id="subject"
          name="subject"
        />
      </FormField>

      {/*description*/}
      <FormField>
        <FormFieldLabel htmlFor="description">Descrição</FormFieldLabel>
        <FormFieldTextarea
          required
          minLength={3}
          placeholder="O que aconteceu? Explique mais sobre o seu problema aqui..."
          rows={6}
          id="description"
          name="description"
        />
      </FormField>

      {/*priority*/}
      <FormField>
        <FormFieldLabel htmlFor="priority">Prioridade</FormFieldLabel>
        <FormFieldSelect defaultValue="" id="priority" name="priority" required>
          <option value="" disabled hidden>
            Qual o nível de prioridade ?
          </option>
          <FormFieldOption value="low">Baixa</FormFieldOption>
          <FormFieldOption value="medium">Média</FormFieldOption>
          <FormFieldOption value="high">Alta</FormFieldOption>
        </FormFieldSelect>
      </FormField>

      {/*status*/}
      <FormField>
        <FormFieldLabel htmlFor="status">Status</FormFieldLabel>
        <FormFieldSelect defaultValue="" id="status" name="status" required>
          <option value="" disabled hidden>
            Qual o status atual ?
          </option>
          <FormFieldOption value="opened">Aberto</FormFieldOption>
          <FormFieldOption value="closed">Fechado</FormFieldOption>
        </FormFieldSelect>
      </FormField>
    </section>
  );
}
