
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTicket } from "@/api/ticket/ticketService";

export function useDeleteTicket() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: deleteTicket,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["tickets"] });
        },
    });
}
