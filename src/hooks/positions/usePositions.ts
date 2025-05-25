// src/hooks/positions/usePositions.ts
import { useQuery } from "@tanstack/react-query";
import { fetchPositions} from "@/api/positions/positionService";
import type { PositionsResponse,SearchParams } from "@/types/types";

export function usePositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
) {
    return useQuery<PositionsResponse, Error>({
        queryKey: ["positions", pageNumber, pageSize, filters],
        queryFn: () => fetchPositions(pageNumber, pageSize, filters),
        keepPreviousData: true,
        staleTime: 60_000,
    });
}
