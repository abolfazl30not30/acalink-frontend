import apiClient from '@/lib/apiClient';
import type { User, UpdateUserPayload } from '@/types/types';

export const fetchCurrentUser = async (): Promise<User> => {
    const { data } = await apiClient.get<User>('/user/me');
    return data;
};

export const updateProfile = async (
    payload: UpdateUserPayload
): Promise<User> => {
    const { data } = await apiClient.patch<User>('/user/me', payload);
    return data;
};
