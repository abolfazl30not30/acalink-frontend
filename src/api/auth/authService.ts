import apiClient from "@/lib/apiClient";
import type {
    RegisterPayload,
    SendConfirmationEmailPayload,
    ConfirmEmailParams,
} from "@/types/types";


export async function registerUser(payload: RegisterPayload): Promise<void> {
    await apiClient.post("/api/Auth/Register", payload);
}

export async function sendConfirmationEmail(
    payload: SendConfirmationEmailPayload,
): Promise<void> {
    await apiClient.post("/api/Auth/SendConfirmationEmail", payload);
}


export async function confirmEmail(params: ConfirmEmailParams): Promise<void> {
    await apiClient.get("/api/Auth/ConfirmEmail", { params });
}

