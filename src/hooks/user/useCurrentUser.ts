import { useQuery } from '@tanstack/react-query';
import { fetchCurrentUser } from '@/api';

export function useCurrentUser() {
    return useQuery(['currentUser'], fetchCurrentUser, {
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 1,
    });
}
