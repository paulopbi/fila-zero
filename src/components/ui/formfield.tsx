import {
  FormContainer,
  FormInput,
  FormLabel,
  FormOption,
  FormSelect,
  FormTextarea,
} from "#/components/ui/form";

export default function FormField() {
  return (
    <>
      {/*title*/}
      <FormContainer>
        <FormLabel htmlFor="subject">Título</FormLabel>
        <FormInput
          required
          minLength={3}
          placeholder="O notebook da contabilidade não liga..."
          id="subject"
          name="subject"
        />
      </FormContainer>

      {/*description*/}
      <FormContainer>
        <FormLabel htmlFor="description">Descrição</FormLabel>
        <FormTextarea
          required
          placeholder="O que aconteceu? Explique mais sobre o seu problema aqui..."
          id="description"
          name="description"
          minLength={3}
          maxLength={1000}
          rows={6}
        />
      </FormContainer>

      {/*priority*/}
      <FormContainer>
        <FormLabel htmlFor="priority">Prioridade</FormLabel>
        <FormSelect defaultValue="" id="priority" name="priority" required>
          <option value="" disabled hidden>
            Qual o nível de prioridade ?
          </option>
          <FormOption value="low">Baixa</FormOption>
          <FormOption value="medium">Média</FormOption>
          <FormOption value="high">Alta</FormOption>
        </FormSelect>
      </FormContainer>

      {/*status*/}
      <FormContainer>
        <FormLabel htmlFor="status">Status</FormLabel>
        <FormSelect defaultValue="" id="status" name="status" required>
          <option value="" disabled hidden>
            Qual o status atual ?
          </option>
          <FormOption value="opened">Aberto</FormOption>
          <FormOption value="closed">Fechado</FormOption>
        </FormSelect>
      </FormContainer>
    </>
  );
}
