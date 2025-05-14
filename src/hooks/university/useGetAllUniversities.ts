
import { useInfiniteQuery  ,type InfiniteData } from '@tanstack/react-query';
import { fetchAllUniversities} from '@/api/university/universityService';
import type { University } from '@/types/types';

export function useGetAllUniversities(pageSize = 10) {
    return useInfiniteQuery<University[], Error,InfiniteData<University[]>,['universities',number],number>({
        queryKey: ['universities', pageSize],
        initialPageParam: 1,
        queryFn: ({ pageParam }) => fetchAllUniversities(pageParam, pageSize),
        getNextPageParam: (lastPage, allPages) =>
            lastPage.length > 0 ? allPages.length + 1 : undefined,
    });
}
