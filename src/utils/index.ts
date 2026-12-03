export const formatCurrentcy = (amount: number): string => {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(amount);
};

export const formatDate = (date: string): string => {
  const dateObj = new Date(date);
  return new Intl.DateTimeFormat("es-CL", {
    year: "numeric",
    month: "long",
    weekday: "long",
    day: "numeric",
  }).format(dateObj);
};
