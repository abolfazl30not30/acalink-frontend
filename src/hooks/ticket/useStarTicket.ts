
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleStar } from "@/api/ticket/ticketService";

export function useStarTicket() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: toggleStar,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["tickets"] });
        },
    });
}
