import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAllNotifications } from "@/api/notification/notificationService";

export function useDeleteAllNotifications() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: deleteAllNotifications,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
    });
}
