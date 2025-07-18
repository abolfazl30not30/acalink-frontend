/* components/auth/forgotPassword/ResetPasswordFP.tsx */
"use client";

import { Button, Input } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toastSuccess, toastError } from "@/lib/toast";
import { useRecoverPassword } from "@/hooks/auth/auth";
import { useRouter } from "next/navigation";


const pwdRule =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{};':"\\|,.<>/?-]).{8,}$/;

const schema = yup.object({
    password: yup.string().matches(pwdRule).required(),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords must match"),
});

type FormValues = yup.InferType<typeof schema>;

export default function ResetPasswordFP({
                                            email,
                                            recoveryCode,
                                        }: {
    email: string;
    recoveryCode: string;
}) {
    const router = useRouter();
    const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: yupResolver(schema),
    });

    const { mutate: resetPassword, isPending } = useRecoverPassword();

    const onSubmit = (v: FormValues) => {
        resetPassword(
            { email, password: v.password, recoveryCode },
            {
                onSuccess: () => {
                    toastSuccess("Password updated! You can now sign in.");
                    router.replace("/sign-in");
                },
                onError: (e) => toastError(e.message),
            },
        );
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mt-8 px-5 md:px-16 space-y-6">
                {/* New password */}
                <div className="space-y-2">
                    <label className="text-brandDarkGray text-sm">New password</label>
                    <Controller
                        control={control}
                        name="password"
                        render={({ field }) => (
                            <Input.Password
                                {...field}
                                size="large"
                                placeholder="new password"
                                status={errors.password ? "error" : ""}
                            />
                        )}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-[0.8rem] mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Confirm password */}
                <div className="space-y-2">
                    <label className="text-brandDarkGray text-sm">Confirm password</label>
                    <Controller
                        control={control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <Input.Password
                                {...field}
                                size="large"
                                placeholder="confirm password"
                                status={errors.confirmPassword ? "error" : ""}
                            />
                        )}
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-[0.8rem] mt-1">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                <Button
                    htmlType="submit"
                    size="large"
                    type="primary"
                    block
                    loading={isPending}
                    className="bg-brandBlue-darkest hover:bg-brandBlue-dark !border-none"
                >
                    Save new password
                </Button>
            </div>
        </form>
    );
}
