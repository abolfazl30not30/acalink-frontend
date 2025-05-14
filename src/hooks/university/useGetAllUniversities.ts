// src/hooks/university/useGetAllUniversities.ts

import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchAllUniversities } from '@/api/university/universityService';
import type { University } from '@/types/university';

export function useGetAllUniversities(pageSize = 10) {
    return useInfiniteQuery<University[], Error>({
        queryKey: ['universities', pageSize],
        queryFn: ({ pageParam = 1 }) => fetchAllUniversities(pageParam, pageSize),
        getNextPageParam: (lastPage, allPages) =>
            lastPage.length > 0 ? allPages.length + 1 : undefined,
    });
}
