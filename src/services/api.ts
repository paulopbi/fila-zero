export const API_ENDPOINT = "http://localhost:3001";

export const getData = async <T,> (url: string): Promise<T> => {
  const request = await fetch(url);

  if (!request.ok) throw new Error("Algo deu errado ao buscar os dados!");

  return await request.json();
};
