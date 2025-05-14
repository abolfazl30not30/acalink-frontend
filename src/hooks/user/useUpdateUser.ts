import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProfile } from '@/api';
import type { UpdateUserPayload } from '@/types/types';

export function useUpdateUser() {
    const qc = useQueryClient();
    return useMutation((payload: UpdateUserPayload) => updateProfile(payload), {
        onSuccess: () => {
            qc.invalidateQueries(['currentUser']);
        },
    });
}
