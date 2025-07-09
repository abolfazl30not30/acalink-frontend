import {
    useInfiniteQuery,
    type InfiniteData,
} from '@tanstack/react-query';
import type { Skill } from '@/types/types';
import {fetchAllSkills} from "@/api/skill/skillService";

export function useGetAllSkills(pageSize = 10) {
    return useInfiniteQuery<
        Skill[],
        Error,
        InfiniteData<Skill[]>,
        ['skills', number],
        number
        >({
        queryKey: ['skills', pageSize],
        initialPageParam: 1,
        queryFn: ({ pageParam }) => fetchAllSkills(pageParam, pageSize),
        getNextPageParam: (lastPage, allPages) =>
            lastPage.length > 0 ? allPages.length + 1 : undefined,
    });
}
