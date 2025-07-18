// src/hooks/positions/positions.ts
import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import {
    fetchPositions,
    fetchBookmarkedPositions,
    notInterested,
    fetchReportPositionTypes,
    reportPosition,
    fetchIsBookmark,
    toggleBookmark, fetchRecommendedPositions,
} from "@/api/positions/positionService";
import type {
    PositionsResponse,
    SearchParams,
    BookmarksResponse,
    ReportPositionType,
    ReportPositionPayload,
} from "@/types/types";
import { fetchPositionParameters } from "@/api/positions/positionService";
import type { Position } from "@/types/types";

/** /Position/Search */
export function usePositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
) {
    return useQuery<PositionsResponse, Error>({
        queryKey: ["positions", pageNumber, pageSize, filters],
        queryFn: () => fetchPositions(pageNumber, pageSize, filters),
        staleTime: 60_000,
    });
}

export function usePositionParameters(positionId?: number) {
    return useQuery<Position, Error>({
        queryKey: ["position", positionId],
        queryFn: () => fetchPositionParameters(positionId!),
        enabled: positionId !== undefined,
        staleTime: 60_000,
    });
}

/** /Position/SearchInBookmarks */
export function useBookmarkedPositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams,
    enabled = true
) {
    return useQuery<BookmarksResponse, Error>({
        queryKey: ["bookmarks", pageNumber, pageSize, filters],
        queryFn: () =>
            fetchBookmarkedPositions(pageNumber, pageSize, filters),
        staleTime: 60_000,
        enabled:enabled
    });
}

export function useRecommendedPositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams,
    enabled = true
) {
    return useQuery<PositionsResponse, Error>({
        queryKey: ["recommends", pageNumber, pageSize, filters],
        queryFn: () =>
            fetchRecommendedPositions(pageNumber, pageSize, filters),
        staleTime: 60_000,
        enabled:enabled
    });
}

/** /Position/NotInterested */
export function useNotInterested() {
    const qc = useQueryClient();
    return useMutation<void, Error, number>({
        mutationFn: notInterested,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["positions"] });
            qc.invalidateQueries({ queryKey: ["bookmarks"] });
        },
    });
}

/** /Position/GetReportPositionTypes */
export function useGetReportPositionTypes() {
    return useQuery<ReportPositionType[], Error>({
        queryKey: ["reportPositionTypes"],
        queryFn: fetchReportPositionTypes,
        staleTime: 24 * 60 * 60 * 1_000,
    });
}

/** /Position/Report */
export function useReportPosition() {
    return useMutation<void, Error, ReportPositionPayload>({
        mutationFn: reportPosition,
    });
}

/** /Position/IsBookmark */
export function useIsBookmark(
    positionId?: number, enabled = true
) {
    return useQuery<boolean, Error>(
        {
            queryKey: ["isBookmark", positionId],
            queryFn: () => fetchIsBookmark(positionId!),
            enabled: enabled && positionId !== undefined,
            staleTime: 60_000,
        }
    );
}

/** /Position/ToggleBookmark */
export function useToggleBookmark() {
    const qc = useQueryClient();
    return useMutation<void, Error, number>({
        mutationFn: toggleBookmark,
        onSuccess: (_data, positionId) => {
            qc.invalidateQueries({ queryKey: ["isBookmark", positionId] });
            qc.invalidateQueries({ queryKey: ["positions"] });
            qc.invalidateQueries({ queryKey: ["bookmarks"] });
        },
    });
}
