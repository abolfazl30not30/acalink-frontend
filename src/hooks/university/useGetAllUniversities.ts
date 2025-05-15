import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import { fetchAllUniversities } from '@/api/university/universityService';
import type { University } from '@/types/types';

export function useGetAllUniversities(
    pageSize = 10,
    search = ''
) {
    return useInfiniteQuery<
        University[],
        Error,
        InfiniteData<University[]>,
        ['universities', number, string],
        number
        >({
        queryKey: ['universities', pageSize, search],
        initialPageParam: 1,
        queryFn: ({ pageParam }) =>
            fetchAllUniversities(pageParam, pageSize, search),
        getNextPageParam: (last, all) =>
            last.length > 0 ? all.length + 1 : undefined,
    });
}