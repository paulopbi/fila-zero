import { CirclePlus } from "lucide-react";
import Button from "#/components/ui/button";

export default function CreateAction() {
  return (
    <Button
      type="submit"
      className="w-full mt-4 flex items-center justify-center gap-2 cursor-pointer"
      size="md"
    >
      Criar <CirclePlus size={19} />
    </Button>
  );
}
