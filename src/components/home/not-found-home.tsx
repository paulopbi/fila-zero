import { MessageAlert } from "#/components/ui/message-alert";

export default function NotFoundHome() {
  return (
    <div className="min-h-dvh flex items-center justify-center max-w-1/2 mx-auto">
      <div>
        <MessageAlert variant="info">
          Não nenhum chamado registrado no momento!
        </MessageAlert>
      </div>
    </div>
  );
}
