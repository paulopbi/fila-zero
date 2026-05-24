export const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  const convertedDate = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
  }).format(date);

  return convertedDate;
};
