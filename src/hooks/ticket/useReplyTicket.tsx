import { useMutation, useQueryClient } from "@tanstack/react-query";
import {replyTicket} from "@/api/ticket/ticketService";

export function useReplyTicket(ticketId: number | string) {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: replyTicket,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["ticket", ticketId] });
            qc.invalidateQueries({ queryKey: ["tickets"] });
        },
    });
}