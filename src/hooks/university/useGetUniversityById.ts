
import { useQuery } from "@tanstack/react-query";
import { getUniversityById } from "@/api/university/universityService";
import type { University } from "@/types/types";

export const useGetUniversityById = (id: string | undefined, enabled = true) =>
    useQuery<University>({
        queryKey: ["university", id],
        queryFn: () => getUniversityById(id as string),
        enabled: !!id && enabled,
        staleTime: 10 * 60_000,
    });

