import type { TicketPayload } from "#/@types";

export const API_ENDPOINT = "http://localhost:3001";

export const getData = async <T>(url: string): Promise<T> => {
  const request = await fetch(url);

  if (!request.ok)
    throw new Error(
      `Algo deu errado ao buscar os dados, erro: ${request.status}`,
    );

  return await request.json();
};

export const createTicket = async (url: string, data: TicketPayload) => {
  const request = await fetch(url, {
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
  });

  if (!request.ok)
    throw new Error(
      `Algo deu errado ao criar o chamado, erro: ${request.status}`,
    );

  return request;
};

export const getOneTicket = async <T>(url: string): Promise<T> => {
  const request = await fetch(url);

  if (!request.ok)
    throw new Error(
      `Não foi possível acessar esse dado, erro: ${request.status}`,
    );

  return await request.json();
};

export const deleteOneTicket = async (url: string) => {
  const request = await fetch(url, {
    method: "DELETE",
  });

  if (!request.ok)
    throw new Error(
      `Algo deu errado ao deletar o chamado, erro: ${request.status}`,
    );

  return request;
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

  return request;
};
