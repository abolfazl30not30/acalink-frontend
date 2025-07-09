/* -----------------------------------------------------------
   src/api/ticket/ticketService.ts
   ----------------------------------------------------------- */
import apiClient from "@/lib/apiClient";
import {
    Ticket,
    TicketMode,
    TicketListParams,
} from "@/types/types";


export async function fetchTickets(
    params: TicketListParams
): Promise<Ticket[]> {
    const { data } = await apiClient.get<Ticket[]>("/api/Message/GetAll", {
        params: {
            pageSize:   params.pageSize,
            pageNumber: params.pageNumber,
            Message:    params.message,
            Mode:       params.mode,
        },
    });
    return data;
}

export async function fetchTicketModes(): Promise<TicketMode[]> {
    const { data } = await apiClient.get<TicketMode[]>(
        "/api/Message/GetMessageSearchModes"
    );
    return data;
}


export async function toggleStar(ticketId: number): Promise<void> {
    await apiClient.post("/api/Message/Starred", null, { params: { ticketId } });
}


export async function deleteTicket(ticketId: number): Promise<void> {
    await apiClient.post("/api/Message/Delete", null, { params: { ticketId } });
}

export async function fetchTicket(ticketId: number | string): Promise<Ticket> {
  const { data } = await apiClient.get<Ticket>("/api/Message/GetAll", {
    params: { ticketId },
  });
  return data;
}

export async function replyTicket(form: FormData): Promise<void> {
  await apiClient.post("/api/Ticket/Reply", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}
