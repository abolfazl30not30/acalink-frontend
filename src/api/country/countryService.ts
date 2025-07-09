
import apiClient from "@/lib/apiClient";
import type { Country } from "@/types/types";

export const fetchAllCountries = async (
    pageNumber: number,
    pageSize: number,
    search = ''
): Promise<Country[]> => {
    const { data } = await apiClient.get<Country[]>('/api/Country/GetAll', {
        params: { pageNumber, pageSize, search },
    });
    return data;
};

export async function getCountryById(id: string): Promise<Country> {
    const { data } = await apiClient.get<Country>("/api/Country/Get", {
        params: { countryId: id },
    });
    return data;
}