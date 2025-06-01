
import apiClient from "@/lib/apiClient";
import {SettingsDTO} from "@/types/types";

/** GET /api/Settings/Get */
export async function fetchSettings() {
    const { data } = await apiClient.get("/api/Settings/Get");
    return data as SettingsDTO;
}

/** POST /api/Settings/Edit */
export async function editSettings(body: SettingsDTO) {
    await apiClient.post("/api/Settings/Edit", body);
}
