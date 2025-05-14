
import { useQuery } from '@tanstack/react-query';
import type { Degree } from '@/types/types';
import {fetchAllDegrees} from "@/api";

export function useGetDegrees() {
    return useQuery<Degree[], Error>({
        queryKey: ['degrees'],
        queryFn: fetchAllDegrees,
    });
}
