import {Skill} from "@/types/types";
import apiClient from "@/lib/apiClient";

export const fetchAllSkills = async (
    pageNumber: number,
    pageSize: number
): Promise<Skill[]> => {
    const { data } = await apiClient.get<Skill[]>(
        '/api/Skill/GetAll',
        { params: { pageNumber, pageSize } }
    );
    return data;
};