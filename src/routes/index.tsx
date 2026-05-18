import { createFileRoute } from "@tanstack/react-router";
import Heading from "#/components/heading";
import Container from "#/components/ui/container";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center gap-4">
      <Container>
        <Heading />
      </Container>
    </main>
  );
}
