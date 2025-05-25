// src/hooks/positions/usePositions.ts
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { fetchPositions,  } from "@/api/positions/positionService";
import type {PositionsResponse, SearchParams} from "@/types/types";

export function usePositions(
    pageNumber: number,
    pageSize: number,
    filters: SearchParams
): UseQueryResult<PositionsResponse, Error> {
    return useQuery<
        PositionsResponse,   // TQueryFnData  (raw)
        Error,               // TError
        PositionsResponse    // TData (what `data` will be)
        >({
        queryKey: ["positions", pageNumber, pageSize, filters],
        queryFn: () => fetchPositions(pageNumber, pageSize, filters),
        staleTime: 60_000,
    });
}
