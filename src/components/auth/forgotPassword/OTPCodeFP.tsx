/* components/auth/forgotPassword/OTPCodeFP.tsx */
"use client";

import { Button, Input } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect, useState } from "react";
import { toastError, toastSuccess } from "@/lib/toast";
import { useVerifyRecoveryCode, useSendPasswordRecoveryCode } from "@/hooks/auth/auth";

const schema = yup.object({ code: yup.string().required() });
type FormValues = yup.InferType<typeof schema>;

export default function OTPCodeFP({
                                      email,
                                      onSuccess,
                                      onBack,
                                  }: {
    email: string;
    onSuccess: (code: string) => void;
    onBack: () => void;
}) {
    const [timer, setTimer] = useState(120);
    const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: yupResolver(schema),
    });

    /* hooks */
    const { mutate: verifyCode, isPending } = useVerifyRecoveryCode();
    const { mutate: resendCode } = useSendPasswordRecoveryCode();

    const onSubmit = (v: FormValues) => {
        verifyCode(
            { email, recoveryCode: v.code },
            {
                onSuccess: () => {
                    toastSuccess("Code verified!");
                    onSuccess(v.code);
                },
                onError: (err) => toastError("The Recovery Code is not Valid"),
            },
        );
    };

    /* timer */
    useEffect(() => {
        const id = setInterval(() => setTimer((t) => Math.max(t - 1, 0)), 1000);
        return () => clearInterval(id);
    }, []);

    const format = (s: number) =>
        `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

    const handleResend = () => {
        resendCode({ email }, { onSuccess: () => toastSuccess("Code resent!") });
        setTimer(120);
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-8 px-16 space-y-6">
                    <div className="space-y-2">
                        <label className="text-brandDarkGray text-sm">Code</label>
                        <Controller
                            name="code"
                            control={control}
                            render={({field}) => (
                                <Input
                                    {...field}
                                    size="large"
                                    placeholder="your code"
                                    status={errors.code ? 'error' : ''}
                                    className="hover:border-brandBlue-darkest"
                                />
                            )}
                        />
                        {errors.code && (
                            <p className="text-red-500 text-[0.8rem] mt-1">{errors.code.message}</p>
                        )}
                        <div className="mt-3 flex justify-between items-center">
                            <Button
                                type="link"
                                disabled={timer > 0}
                                className={`!text-[1rem] ${timer === 0 ? '!text-brandBlue-darkest' : '!text-brandGray'} hover:!text-brandBlue-dark`}
                                onClick={handleResend}
                            >
                                Resend Code
                            </Button>
                            <div>
                            <span className="text-brandBlue p-3">
                                {`${format(timer)}`}
                            </span>
                            </div>
                        </div>
                    </div>

                    <Button
                        loading={isPending}
                        htmlType="submit"
                        size="large"
                        type="primary"
                        block
                        className="bg-brandBlue-darkest hover:bg-brandBlue-dark !border-none"
                    >
                        Sign in / Sign up
                    </Button>
                </div>
            </form>
        </div>
    );
}