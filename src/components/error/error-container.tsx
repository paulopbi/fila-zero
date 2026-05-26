import { RotateCcwIcon } from "lucide-react";
import Button from "#/components/ui/button";
import { MessageAlert } from "#/components/ui/message-alert";

export default function ErrorContainer({ message }: { message: string }) {
  return (
    <div className="grid place-items-center min-h-dvh">
      <div className="flex flex-col gap-4 items-center justify-center">
        <MessageAlert>{message}</MessageAlert>
        <div>
          <Button onClick={() => location.reload()} size="md">
            Tente novamente <RotateCcwIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}
