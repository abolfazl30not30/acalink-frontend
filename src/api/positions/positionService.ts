// src/api/positions/positionService.ts
import apiClient from "@/lib/apiClient";
import {

    PositionsResponse,
    SearchParams,
} from "@/types/types";

export async function fetchPositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
): Promise<PositionsResponse> {
    const params = { ...filters, pageNumber, pageSize };
    const { data } = await apiClient.get<PositionsResponse>("/api/Position/Search", { params });
    return data;
}
