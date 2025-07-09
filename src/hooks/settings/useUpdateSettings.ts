import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editSettings } from "@/api/settings/settingsService";
import type { SettingsDTO } from "@/types/types";

export function useUpdateSettings() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (body: SettingsDTO) => editSettings(body),
        onSuccess : () => qc.invalidateQueries({ queryKey: ["settings"] }),
    });
}
