import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import {
    fetchThread,
    fetchAllMessages,
    sendMessage,
    starMessage,
    deleteMessage,
    deleteAllMessages,
    markAllAsRead,
    fetchMessageSearchModes,
    fetchMessageSearchMode,
} from "@/api/message/messageService";
import type {
    MessageThreadItem,
    MessageSummary,
    GetAllMessagesQuery,
    SendMessagePayload,
    SearchMode,
} from "@/types/types";


export function useGetThread(threadId?: string) {
    return useQuery<MessageThreadItem[], Error>({
        queryKey: ["messageThread", threadId],
        queryFn: () => fetchThread(threadId!),
        enabled: !!threadId,
        staleTime: 60_000,
    });
}


export function useGetAllMessages(params: GetAllMessagesQuery) {
    return useQuery<MessageSummary[], Error>({
        queryKey: [
            "messages",
            params.Content,
            params.Mode,
            params.SortByDesc,
            params.pageNumber,
            params.pageSize,
        ],
        queryFn: () => fetchAllMessages(params),
        staleTime: 60_000,
    });
}


export function useSendMessage() {
    const qc = useQueryClient();
    return useMutation<void, Error, SendMessagePayload>({
        mutationFn: sendMessage,
        onSuccess: () => {
            qc.invalidateQueries({queryKey:["messages"]});
            qc.invalidateQueries({queryKey:["messageThread"]});
        },
    });
}


export function useStarMessage() {
    const qc = useQueryClient();
    return useMutation<void, Error, number>({
        mutationFn: starMessage,
        onSuccess: () => {
            qc.invalidateQueries({queryKey:["messages"]});
            qc.invalidateQueries({queryKey:["messageThread"]});
        },
    });
}


export function useDeleteMessage() {
    const qc = useQueryClient();
    return useMutation<void, Error, number>({
        mutationFn: deleteMessage,
        onSuccess: () => {
            qc.invalidateQueries({queryKey : ["messages"]});
            qc.invalidateQueries({queryKey:["messageThread"]});
        },
    });
}


export function useDeleteAllMessages() {
    const qc = useQueryClient();
    return useMutation<void, Error>({
        mutationFn: deleteAllMessages,
        onSuccess: () => {
            qc.invalidateQueries({queryKey:["messages"]});
            qc.invalidateQueries({queryKey:["messageThread"]});
        },
    });
}


export function useMarkAllAsRead() {
    const qc = useQueryClient();
    return useMutation<void, Error>({
        mutationFn: markAllAsRead,
        onSuccess: () => {
            qc.invalidateQueries({queryKey:["messages"]});
        },
    });
}


export function useGetMessageSearchModes() {
    return useQuery<SearchMode[], Error>({
        queryKey: ["messageSearchModes"],
        queryFn: fetchMessageSearchModes,
        staleTime: 24 * 60 * 60 * 1000,
    });
}


export function useGetMessageSearchMode(id?: number) {
    return useQuery<SearchMode, Error>({
        queryKey: ["messageSearchMode", id],
        queryFn: () => fetchMessageSearchMode(id!),
        enabled: typeof id === "number",
        staleTime: 24 * 60 * 60 * 1000,
    });
}
