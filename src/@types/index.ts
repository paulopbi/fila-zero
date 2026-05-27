export type TicketPriority = "low" | "medium" | "high";
export type TicketStatus = "opened" | "closed";

export type APIResponseData = {
  id: string;
  subject: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  created_at: string;
};

export interface TicketPayload {
  subject: string;
  description: string;
  priority: string;
  status: string;
}
