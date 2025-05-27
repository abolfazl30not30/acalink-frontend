
import { useQuery } from "@tanstack/react-query";
import { getDepartmentById } from "@/api/university/universityService";
import type { Department } from "@/types/types";

export const useGetDepartmentById = (
    id: string | undefined,
    enabled = true
) =>
    useQuery<Department>({
        queryKey: ["department", id],
        queryFn: () => getDepartmentById(id as string),
        enabled: !!id && enabled,
        staleTime: 10 * 60_000,
    });
