import {
    useInfiniteQuery,
    type InfiniteData,
} from '@tanstack/react-query';

import type { Department } from '@/types/types';
import { fetchAllUniversityDepartments} from "@/api";

export function useGetDepartmentsByUniversity(
    universityId: string | undefined,
    pageSize = 10
) {
    return useInfiniteQuery<
        Department[],                              // TQueryFnData
        Error,                                     // TError
        InfiniteData<Department[]>,                // TData
        ['departments', string | undefined, number], // TQueryKey
        number                                     // TPageParam
        >({
        queryKey: ['departments', universityId, pageSize],
        enabled: Boolean(universityId),
        initialPageParam: 1,
        queryFn: ({ pageParam }) =>
            fetchAllUniversityDepartments(universityId!, pageParam, pageSize),
        getNextPageParam: (lastPage, allPages) =>
            lastPage.length > 0 ? allPages.length + 1 : undefined,
    });
}
