import { useQuery } from "@tanstack/react-query";
import { fetchSettings } from "@/api/settings/settingsService";

export function useGetSettings() {
    return useQuery({
        queryKey: ["settings"],
        queryFn : fetchSettings,
        staleTime: 5 * 60_000,
    });
}
