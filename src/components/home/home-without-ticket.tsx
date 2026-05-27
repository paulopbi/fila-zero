import { MessageAlert } from "#/components/ui/message-alert";

export default function HomeWithoutTicket() {
  return (
    <div className="max-w-1/2 mx-auto">
      <MessageAlert variant="info">
        Não há nenhum chamado registrado, crie um novo.
      </MessageAlert>
    </div>
  );
}
