import { useQuery } from "@tanstack/react-query";
import { fetchTickets } from "@/api/ticket/ticketService";
import type { Ticket, TicketListParams } from "@/types/ticket";

export function useGetTickets(params: TicketListParams) {
    return useQuery<Ticket[], Error>({
        queryKey: ["tickets", params],
        queryFn:  () => fetchTickets(params),
        keepPreviousData: true,
    });
}