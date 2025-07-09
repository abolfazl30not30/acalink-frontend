
import { useQuery } from "@tanstack/react-query";
import { getDegreeById } from "@/api/university/universityService";
import type { Degree} from "@/types/types";

export const useGetDegreeById = (id: string | undefined, enabled = true) =>
    useQuery<Degree>({
        queryKey: ["degree", id],
        queryFn: () => getDegreeById(id as string),
        enabled: !!id && enabled,
        staleTime: 10 * 60_000,
    });
