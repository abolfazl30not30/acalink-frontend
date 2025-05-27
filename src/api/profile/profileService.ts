// src/api/profile/profileService.ts
import apiClient from "@/lib/apiClient";
import type {EditProfilePayload, ServerProfile} from "@/types/types";


export async function fetchProfile(): Promise<ServerProfile> {
    const { data } = await apiClient.get<ServerProfile>("/api/Profile/Get");
    return data;
}



export async function editProfile({ formData }: EditProfilePayload) {
    const { data } = await apiClient.post<ServerProfile>(
        "/api/Profile/Edit",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
    );
    return data;
}
