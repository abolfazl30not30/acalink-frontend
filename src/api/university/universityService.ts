
import apiClient from '@/lib/apiClient';
import type {Degree, Major, University} from '@/types/types';
import type { Department } from '@/types/types';

export const fetchAllUniversities = async (
    pageNumber: number,
    pageSize: number,
    search = ''
): Promise<University[]> => {
    const { data } = await apiClient.get<University[]>('/api/University/GetAll', {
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
        '/api/University/GetDepartments',
        { params: {
                universityId: Number(universityId),
                pageNumber,
                pageSize,
                search
            }}
    );
    return data;
};

export const fetchAllDepartments = async (
    pageNumber: number,
    pageSize: number,
    search = ''
): Promise<Department[]> => {
    const { data } = await apiClient.get<Department[]>(
        '/api/University/GetDepartments',
        { params: {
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
    const { data } = await apiClient.get<Major[]>('/api/University/GetMajors', {
        params: { pageNumber, pageSize, search },
    });
    return data;
};

export const fetchAllDegrees = async (): Promise<Degree[]> => {
    const { data } = await apiClient.get<Degree[]>('/api/University/GetDegrees');
    return data;
};

export async function getUniversityById(id: string) {
    const { data } = await apiClient.get<University>("/api/University/Get", {
        params: { universityId: id },
    });
    return data;
}

export async function getDegreeById(id: string) {
    const { data } = await apiClient.get<Degree>(
        "/api/University/GetDegree",
        { params: { universityDegreeId: id } }
    );
    return data;
}

export async function getDepartmentById(id: string) {
    const { data } = await apiClient.get<Department>(
        "/api/University/GetDepartment",
        { params: { universityDepartmentId: id } }
    );
    return data;
}

export async function getMajorById(id: string) {
    const { data } = await apiClient.get<Major>("/api/University/GetMajor", {
        params: { universityMajorId: id },
    });
    return data;
}