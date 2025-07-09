import { useQuery } from "@tanstack/react-query";
import { getCountryById } from "@/api/country/countryService";
import type { Country } from "@/types/types";

/** Fetch a single country (used when a stored id is not in the current page). */
export function useGetCountryById(id?: string | null, enabled = true) {
    return useQuery<Country, Error>({
        queryKey: ["country", id],
        queryFn: () => getCountryById(id!),  // id! is safe when enabled && id
        enabled: enabled && !!id,
        staleTime: 60_000,
    });
}
