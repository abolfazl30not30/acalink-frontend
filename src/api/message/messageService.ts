import apiClient from "@/lib/apiClient";
import type {
    MessageThreadItem,
    MessageSummary,
    GetAllMessagesQuery,
    SendMessagePayload,
    SearchMode,
} from "@/types/types";

/** GET /api/Message/GetThread?threadId=… */
export async function fetchThread(
    threadId: string,
): Promise<MessageThreadItem[]> {
    const { data } = await apiClient.get<MessageThreadItem[]>(
        "/api/Message/GetThread",
        { params: { threadId } },
    );
    return data;
}

/** GET /api/Message/GetAll */
export async function fetchAllMessages(
    params: GetAllMessagesQuery,
): Promise<MessageSummary[]> {
    const { data } = await apiClient.get<MessageSummary[]>(
        "/api/Message/GetAll",
        { params },
    );
    return data;
}

/** POST /api/Message/Send (multipart/form-data) */
export async function sendMessage({
                                      formData,
                                  }: SendMessagePayload): Promise<void> {
    await apiClient.post(
        "/api/Message/Reply",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
    );
}

/** POST /api/Message/Starred?messageId=… */
export async function starMessage(messageId: number): Promise<void> {
    await apiClient.post(
        "/api/Message/Starred",
        null,
        { params: { messageId } },
    );
}

/** POST /api/Message/Delete?messageId=… */
export async function deleteMessage(messageId: number): Promise<void> {
    await apiClient.post(
        "/api/Message/Delete",
        null,
        { params: { messageId } },
    );
}

/** POST /api/Message/DeleteAll */
export async function deleteAllMessages(): Promise<void> {
    await apiClient.post("/api/Message/DeleteAll");
}

/** POST /api/Message/MarkAllAsRead */
export async function markAllAsRead(): Promise<void> {
    await apiClient.post("/api/Message/MarkAllAsRead");
}

/** GET /api/Message/GetMessageSearchModes */
export async function fetchMessageSearchModes(): Promise<SearchMode[]> {
    const { data } = await apiClient.get<SearchMode[]>(
        "/api/Message/GetMessageSearchModes",
    );
    return data;
}

/** GET /api/Message/GetMessageSearchMode?messageSearchModeId=… */
export async function fetchMessageSearchMode(
    messageSearchModeId: number,
): Promise<SearchMode> {
    const { data } = await apiClient.get<SearchMode>(
        "/api/Message/GetMessageSearchMode",
        { params: { messageSearchModeId } },
    );
    return data;
}
