import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markAsRead } from "@/api/notification/notificationService";

export function useMarkNotificationAsRead() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: markAsRead,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
    });
}
