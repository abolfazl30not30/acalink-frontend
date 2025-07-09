// src/hooks/university/useGetAllDepartments.ts
import {InfiniteData, useInfiniteQuery} from "@tanstack/react-query";
import type { Department } from "@/types/types";
import { fetchAllDepartments } from '@/api';


export function useGetAllDepartments(pageSize = 10, search = "") {
    return useInfiniteQuery<Department[],
        Error,
        InfiniteData<Department[]>,
        ['departments', number, string],
        number>({
        queryKey: ["departments", pageSize, search],
        initialPageParam: 1,
        queryFn: ({ pageParam }) =>
            fetchAllDepartments(pageParam, pageSize, search),
        getNextPageParam: (last, all) =>
            last.length > 0 ? all.length + 1 : undefined,
    });
}
