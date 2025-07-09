
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { fetchProfile } from "@/api/profile/profileService";
import type { ServerProfile } from "@/types/types";

export function useGetProfile(): UseQueryResult<ServerProfile, Error> {
    return useQuery<ServerProfile, Error>({
        queryKey: ["profile"],
        queryFn: fetchProfile,
        staleTime: 60 * 1000,    // 1 min
    });
}
