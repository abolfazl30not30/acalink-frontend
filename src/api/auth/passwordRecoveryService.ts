import apiClient from "@/lib/apiClient";
import type {
    SendPasswordRecoveryCodePayload,
    VerifyRecoveryCodePayload,
    RecoverPasswordPayload,
    ChangePasswordPayload,
} from "@/types/types";

export async function sendPasswordRecoveryCode(
    payload: SendPasswordRecoveryCodePayload,
): Promise<void> {
    await apiClient.post("/api/Auth/SendPasswordRecoveryCode", payload);
}


export async function verifyRecoveryCode(
    payload: VerifyRecoveryCodePayload,
): Promise<void> {
    await apiClient.post("/api/Auth/IsPasswordRecoveryCodeValid", payload);
}


export async function recoverPassword(
    payload: RecoverPasswordPayload,
): Promise<void> {
    await apiClient.post("/api/Auth/RecoveryPassword", payload);
}


export async function changePassword(
    payload: ChangePasswordPayload,
): Promise<void> {
    await apiClient.post("/api/Auth/ChangePassword", payload);
}
