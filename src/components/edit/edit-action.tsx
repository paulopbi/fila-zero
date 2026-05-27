import { Edit } from "lucide-react";
import Button from "#/components/ui/button";

export default function EditAction() {
  return (
    <Button size="md" className="w-full cursor-pointer">
      Editar chamado <Edit size={20} />
    </Button>
  );
}
