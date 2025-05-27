
import type { NotificationItem } from "@/types/types";
import apiClient from "@/lib/apiClient";

/* ---------- GET /Notification/GetAll ---------- */
export async function fetchNotifications(): Promise<NotificationItem[]> {
    const { data } = await apiClient.get<NotificationItem[]>("/api/Notification/GetAll");
    return data;
}

/* ---------- GET /Notification/DeleteAll ---------- */
export async function deleteAllNotifications(): Promise<void> {
    await apiClient.get("/api/Notification/DeleteAll");
}

/* ---------- POST /Notification/MarkAsRead?notificationId=... ---------- */
export async function markAsRead(notificationId: number): Promise<void> {
    await apiClient.post("/api/Notification/MarkAsRead", null, {
        params: { notificationId },
    });
}
