export const API_ENDPOINT = "http://localhost:3001";

export const getData = async <T>(url: string): Promise<T> => {
  const request = await fetch(url);

  if (!request.ok) throw new Error("Algo deu errado ao buscar os dados!");

  return await request.json();
};

type CreateTicketPayload = {
  subject: string;
  description: string;
  priority: string;
  status: string;
};

export const createTicket = async (url: string, data: CreateTicketPayload) => {
  const config: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      subject: data.subject,
      description: data.description,
      priority: data.priority,
      status: data.status,
      created_at: new Date(),
    }),
  };
  const request = await fetch(url, config);
  return request;
};
