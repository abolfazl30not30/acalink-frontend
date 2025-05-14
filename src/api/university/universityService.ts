
import apiClient from '@/lib/apiClient';
import type { University } from '@/types/types';

export const fetchAllUniversities = async (
    pageNumber: number,
    pageSize: number
): Promise<University[]> => {
    const { data } = await apiClient.get<University[]>(
        '/University/GetAll',
        { params: { pageNumber, pageSize } }
    );
    return data;
};
