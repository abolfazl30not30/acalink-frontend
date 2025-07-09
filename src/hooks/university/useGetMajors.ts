import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import type { Major } from '@/types/types';
import {fetchAllMajors} from "@/api";

export function useGetMajors(pageSize = 10, search = '') {
    return useInfiniteQuery<
        Major[],
        Error,
        InfiniteData<Major[]>,
        ['majors', number, string],
        number
        >({
        queryKey: ['majors', pageSize, search],
        initialPageParam: 1,
        queryFn: ({ pageParam }) => fetchAllMajors(pageParam, pageSize, search),
        getNextPageParam: (last, all) =>
            last.length > 0 ? all.length + 1 : undefined,
    });
}