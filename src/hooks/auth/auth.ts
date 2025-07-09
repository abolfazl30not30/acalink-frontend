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
