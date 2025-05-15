import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import { fetchAllUniversityDepartments } from '@/api';
import type { Department } from '@/types/types';

export function useGetDepartmentsByUniversity(
    universityId: string | undefined,
    pageSize = 10,
    search = ''
) {
    return useInfiniteQuery<
        Department[],
        Error,
        InfiniteData<Department[]>,
        ['departments', string | undefined, number, string],
        number
        >({
        queryKey: ['departments', universityId, pageSize, search],
        enabled: Boolean(universityId),
        initialPageParam: 1,
        queryFn: ({ pageParam }) =>
            fetchAllUniversityDepartments(universityId!, pageParam, pageSize, search),
        getNextPageParam: (last, all) =>
            last.length > 0 ? all.length + 1 : undefined,
    });
}