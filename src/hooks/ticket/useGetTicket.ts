import { useQuery } from "@tanstack/react-query";
import {Ticket} from "@/types/types";
import {fetchTicket} from "@/api/ticket/ticketService";

export function useGetTicket(ticketId: string | number) {
    return useQuery<Ticket, Error>({
        queryKey: ["ticket", ticketId],
        queryFn : () => fetchTicket(ticketId),
        staleTime: 60_000,
    });
}