import { useQuery } from "@tanstack/react-query";
import { fetchNotifications } from "@/api/notification/notificationService";

export function useGetAllNotifications() {
    return useQuery({
        queryKey: ["notifications"],
        queryFn: fetchNotifications,
        staleTime: 60_000,
    });
}
