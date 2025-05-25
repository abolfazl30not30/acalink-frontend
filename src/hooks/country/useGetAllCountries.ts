
import {
    useInfiniteQuery,
    type InfiniteData,
} from "@tanstack/react-query";
import { fetchAllCountries } from "@/api/country/countryService";
import type { Country } from "@/types/types";

export function useGetAllCountries(pageSize = 10, search = "") {
    return useInfiniteQuery<
        Country[],
        Error,
        InfiniteData<Country[]>,
        ["countries", number, string],
        number
        >({
        queryKey: ["countries", pageSize, search],
        initialPageParam: 1,
        queryFn: ({ pageParam }) =>
            fetchAllCountries(pageParam, pageSize, search),
        getNextPageParam: (last, all) =>
            last.length > 0 ? all.length + 1 : undefined,
    });
}
