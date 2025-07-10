import React from "react";
import { useMutation } from "@tanstack/react-query";
import {
    registerUser,
    sendConfirmationEmail,
    confirmEmail,
} from "@/api/auth/authService";
import type {
    RegisterPayload,
    SendConfirmationEmailPayload,
    ConfirmEmailParams,
} from "@/types/types";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toastSuccess, toastError } from "@/lib/toast";
import {
    sendPasswordRecoveryCode,
    verifyRecoveryCode,
    recoverPassword,
    changePassword,
} from "@/api/auth/passwordRecoveryService";
import type {
    SendPasswordRecoveryCodePayload,
    VerifyRecoveryCodePayload,
    RecoverPasswordPayload,
    ChangePasswordPayload,
} from "@/types/types";


export function useRegister(onSuccess?: () => void) {
    return useMutation<void, Error, RegisterPayload>({
        mutationFn: registerUser,
        onSuccess,
    });
}


export function useSendConfirmationEmail() {
    return useMutation<void, Error, SendConfirmationEmailPayload>({
        mutationFn: sendConfirmationEmail,
    });
}


export function useConfirmEmail(passwordRef: React.MutableRefObject<string>) {
    const router = useRouter();

    return useMutation<void, Error, ConfirmEmailParams>({
        mutationFn: confirmEmail,
        onSuccess: async (_, vars) => {
            try {
                const res = await signIn("credentials", {
                    email: vars.email,
                    password: passwordRef.current,
                    redirect: false,
                });
                if (res?.error) throw new Error(res.error);
                toastSuccess("Welcome!");
                router.replace("/panel/profile");
            } catch (err: any) {
                toastError(err.message ?? "Auto sign-in failed");
                router.replace("/sign-in");
            }
        },
    });
}


export function useSendPasswordRecoveryCode() {
    return useMutation<void, Error, SendPasswordRecoveryCodePayload>({
        mutationFn: sendPasswordRecoveryCode,
    });
}


export function useVerifyRecoveryCode() {
    return useMutation<void, Error, VerifyRecoveryCodePayload>({
        mutationFn: verifyRecoveryCode,
    });
}


export function useRecoverPassword() {
    return useMutation<void, Error, RecoverPasswordPayload>({
        mutationFn: recoverPassword,
    });
}



export function useChangePassword() {
    return useMutation<void, Error, ChangePasswordPayload>({
        mutationFn: changePassword,
    });
}

