
import { useQuery } from "@tanstack/react-query";
import { fetchTicketModes } from "@/api/ticket/ticketService";
import type { TicketMode } from "@/types/ticket";

export function useGetTicketSearchModes() {
    return useQuery<TicketMode[], Error>({
        queryKey: ["ticket-modes"],
        queryFn:  fetchTicketModes,
        staleTime: 60_000,
    });
}
