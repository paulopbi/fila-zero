import { createFileRoute } from "@tanstack/react-router";
import type { APIResponseData } from "#/@types";
import ErrorContainer from "#/components/error/error-container";
import HomeCard from "#/components/home/card-home";
import HomeHeading from "#/components/home/home-heading";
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
      <HomeHeading />

      {/*with data*/}
      {hasTicket &&
        ticketData.map((ticket) => <HomeCard {...ticket} key={ticket.id} />)}
    </Container>
  );
}
