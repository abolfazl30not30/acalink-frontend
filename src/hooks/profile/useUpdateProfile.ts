// src/hooks/profile/useUpdateProfile.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProfile} from "@/api/profile/profileService";
import type { ServerProfile } from "@/types/types";
import {EditProfilePayload} from "@/types/types";

export function useUpdateProfile() {
    const qc = useQueryClient();
    return useMutation<ServerProfile, Error, EditProfilePayload>({
        mutationFn: editProfile,
        onSuccess: async () => {
            await qc.invalidateQueries({ queryKey: ["profile"] });
        },
    });
}
