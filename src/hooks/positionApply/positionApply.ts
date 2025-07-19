import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";
import {
    fetchPositionApplies,
    fetchPositionApplyDocumentTypes,
    hasApplied, applyPosition,
} from "@/api/positionApply/positionApplyService";
import type {
    PositionApply,
    PositionApplyDocumentType,
    ApplyPositionPayload,
    GetPositionAppliesQuery,
} from "@/types/types";


export function useGetPositionApplies(params: GetPositionAppliesQuery) {
    return useQuery<PositionApply[], Error>({
        queryKey: ["positionApplies", params.pageNumber, params.pageSize, params.search],
        queryFn: () => fetchPositionApplies(params),
        staleTime: 60_000,
    });
}

export function useGetPositionApplyDocumentTypes() {
    return useQuery<PositionApplyDocumentType[],Error>({
        queryKey: ["positionApplyDocumentTypes"],
        queryFn: fetchPositionApplyDocumentTypes,
        staleTime: 24 * 60 * 60 * 1000,
    });
}

export function useHasApplied(positionId?: number,enabled = true) {
    return useQuery<boolean,Error>({
        queryKey: ["hasApplied", positionId],
        queryFn: () => hasApplied(positionId as number),
        enabled: typeof positionId === "number" && enabled,
        staleTime: 5 * 60 * 1000,
    });
}

export function useApplyPosition() {
    const qc = useQueryClient();
    return useMutation<PositionApply, Error, ApplyPositionPayload>({
        mutationFn: applyPosition,
        onSuccess: async () => {
            await Promise.all([
                qc.invalidateQueries({ queryKey: ["positionApplies"] }),
                qc.invalidateQueries({ queryKey: ["hasApplied"] }),
            ]);
        },
    });
}