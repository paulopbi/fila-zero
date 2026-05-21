import { Send } from "lucide-react";
import Button from "#/components/ui/button";

export default function CreateAction() {
  return (
    <>
      {/*submit button*/}
      <Button
        type="submit"
        className="w-full mt-4 flex items-center justify-center gap-2 cursor-pointer"
        size="md"
      >
        Enviar <Send size={19} />
      </Button>
    </>
  );
}
