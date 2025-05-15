import {
    useInfiniteQuery,
    type InfiniteData,
} from '@tanstack/react-query';
import type { Major } from '@/types/types';
import {fetchAllMajors} from "@/api";
export function useGetMajors(pageSize = 10) {
    return useInfiniteQuery<
        Major[],
        Error,
        InfiniteData<Major[]>,
        ['majors', number],
        number
        >({
        queryKey: ['majors', pageSize],
        initialPageParam: 1,
        queryFn: ({ pageParam }) => fetchAllMajors(pageParam, pageSize),
        getNextPageParam: (lastPage, allPages) =>
            lastPage.length > 0 ? allPages.length + 1 : undefined,
    });
}
