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
        Department[],
        Error,
        InfiniteData<Department[]>,
        ['departments', string | undefined, number],
        number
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
