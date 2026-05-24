import { createFileRoute } from "@tanstack/react-router";
import type { APIResponseData } from "#/@types";
import ErrorContainer from "#/components/error/error-container";
import HomeCard from "#/components/home/card-home";
import Heading from "#/components/home/heading";
import NotFoundHome from "#/components/home/not-found-home";
import Container from "#/components/ui/container";
import { API_ENDPOINT, getData } from "#/services/api";

export const Route = createFileRoute("/")({
  component: Home,
  loader: () => getData<APIResponseData[]>(`${API_ENDPOINT}/tickets`),
  errorComponent: ({ error }) => <ErrorContainer message={error.message} />,
});

function Home() {
  const ticketData = Route.useLoaderData();
  const hasTicket = ticketData.length !== 0;

  return (
    <Container>
      {/*top*/}
      <Heading />

      {/*without data*/}
      {!hasTicket && <NotFoundHome />}

      {/*with data*/}
      {hasTicket &&
        ticketData.map((ticket) => <HomeCard {...ticket} key={ticket.id} />)}
    </Container>
  );
}
