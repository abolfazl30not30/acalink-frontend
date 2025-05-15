
import apiClient from '@/lib/apiClient';
import type {Degree, Major, University} from '@/types/types';
import type { Department } from '@/types/types';

export const fetchAllUniversities = async (
    pageNumber: number,
    pageSize: number,
    search = ''
): Promise<University[]> => {
    const { data } = await apiClient.get<University[]>('/University/GetAll', {
        params: { pageNumber, pageSize, search },
    });
    return data;
};

export const fetchAllUniversityDepartments = async (
    universityId: string,
    pageNumber: number,
    pageSize: number,
    search = ''
): Promise<Department[]> => {
    const { data } = await apiClient.get<Department[]>(
        '/University/GetDepartments',
        { params: {
                universityId: Number(universityId),
                pageNumber,
                pageSize,
                search
            }}
    );
    return data;
};


export const fetchAllMajors = async (
    pageNumber: number,
    pageSize: number,
    search = ''
): Promise<Major[]> => {
    const { data } = await apiClient.get<Major[]>('/University/GetMajors', {
        params: { pageNumber, pageSize, search },
    });
    return data;
};

export const fetchAllDegrees = async (): Promise<Degree[]> => {
    const { data } = await apiClient.get<Degree[]>('/University/GetDegrees');
    return data;
};
