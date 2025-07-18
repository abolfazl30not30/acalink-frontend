import apiClient from "@/lib/apiClient";
import type {
    PositionsResponse,
    SearchParams,
    BookmarksResponse,
    ReportPositionType,
    ReportPositionPayload, Position,
} from "@/types/types";

/** existing: /api/Position/Search */
export async function fetchPositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
): Promise<PositionsResponse> {
    const params = { ...filters, pageNumber, pageSize };
    const { data } = await apiClient.get<PositionsResponse>(
        "/api/Position/Search",
        { params }
    );
    return data;
}

export async function fetchPositionParameters(
    positionId: number
): Promise<Position> {
    const { data } = await apiClient.get<Position>(
        "/api/Position/Get",
        { params: { positionId } }
    );
    return data;
}

/** GET /api/Position/SearchInBookmarks */
export async function fetchBookmarkedPositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
): Promise<BookmarksResponse> {
    const params = { ...filters, pageNumber, pageSize };
    const { data } = await apiClient.get<BookmarksResponse>(
        "/api/Position/SearchInBookmarks",
        { params }
    );
    return data;
}

export async function fetchRecommendedPositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
): Promise<PositionsResponse> {
    const params = { ...filters, pageNumber, pageSize };
    const { data } = await apiClient.get<PositionsResponse>(
        "/api/Position/SearchInRecommends",
        { params }
    );
    return data;
}

/** POST /api/Position/NotInterested */
export async function notInterested(
    positionId: number
): Promise<void> {
    await apiClient.post("/api/Position/NotInterested", positionId,{ headers: { "Content-Type": "application/json" }});
}

/** GET /api/Position/GetReportPositionTypes */
export async function fetchReportPositionTypes(): Promise<ReportPositionType[]> {
    const { data } = await apiClient.get<ReportPositionType[]>(
        "/api/Position/GetReportPositionTypes"
    );
    return data;
}

/** POST /api/Position/Report */
export async function reportPosition(
    payload: ReportPositionPayload
): Promise<void> {
    await apiClient.post("/api/Position/Report", payload);
}

/** GET /api/Position/IsBookmark?positionId=… */
export async function fetchIsBookmark(
    positionId: number
): Promise<boolean> {
    const { data } = await apiClient.get<boolean>("/api/Position/IsBookmark", {
        params: { positionId },
    });
    return data;
}

/** POST /api/Position/ToggleBookmark */
export async function toggleBookmark(
    positionId: number
): Promise<void> {
    await apiClient.post("/api/Position/ToggleBookmark", positionId,{ headers: { "Content-Type": "application/json" } });
}
