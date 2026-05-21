import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export default function ReturnButton() {
  return (
    <>
      {/*return*/}
      <Link
        to="/"
        className="bg-surface text-muted text-sm border p-2 rounded-full inline-flex items-center justify-center gap-2 mb-6 hover:bg-surface/50"
      >
        <ArrowLeft size={20} />
      </Link>
    </>
  );
}
