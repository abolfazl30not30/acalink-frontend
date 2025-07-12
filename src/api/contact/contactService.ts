import apiClient from "@/lib/apiClient";

export async function submitContactUs(formData: FormData): Promise<void> {
    await apiClient.post<void>(
        "/api/ContactUs/Submit",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
    );
}
