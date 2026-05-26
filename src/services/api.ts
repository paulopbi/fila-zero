interface TicketPayload {
  subject: string;
  description: string;
  priority: string;
  status: string;
}

export const API_ENDPOINT = "http://localhost:3001";

export const getData = async <T>(url: string): Promise<T> => {
  const request = await fetch(url);

  if (!request.ok) throw new Error("Algo deu errado ao buscar os dados!");

  return await request.json();
};

export const createTicket = async (url: string, data: TicketPayload) => {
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

export const getOneTicket = async (url: string) => {
  const request = await fetch(url);
  if (!request.ok) throw new Error("Não foi possível acessar esse dado!");

  const response = await request.json();
  return response;
};

export const deleteOneTicket = async (url: string) => {
  const request = await fetch(url, {
    method: "DELETE",
  });

  if (!request.ok)
    throw new Error(
      `Erro ao deletar o ticket, status do erro ${request.status}`,
    );

  console.log("item deletado");
};

export const updateOneTicket = async (url: string, data: TicketPayload) => {
  const request = await fetch(url, {
    method: "PUT",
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
  });

  if (!request.ok)
    throw new Error(
      `Algo deu errado ao editar o chamado, erro: ${request.status}`,
    );
};
