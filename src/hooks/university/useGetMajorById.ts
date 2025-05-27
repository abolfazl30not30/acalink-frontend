/* -------------------------------------------------------------
   src/hooks/university/useGetMajorById.ts
   ------------------------------------------------------------- */
import { useQuery } from "@tanstack/react-query";
import { getMajorById } from "@/api/university/universityService";
import type { Major } from "@/types/types";

export const useGetMajorById = (id: string | undefined, enabled = true) =>
    useQuery<Major>({
        queryKey: ["major", id],
        queryFn: () => getMajorById(id as string),
        enabled: !!id && enabled,
        staleTime: 10 * 60_000,
    });
