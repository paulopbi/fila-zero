export type TicketPriority = "low" | "medium" | "high";
export type TicketStatus = "pending" | "closed";

export interface APIData {
  id: string;
  subject: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
}
