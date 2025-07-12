/* components/auth/forgotPassword/SendEmailFP.tsx */
"use client";

import { Input, Button } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toastSuccess, toastError } from "@/lib/toast";
import { useSendPasswordRecoveryCode } from "@/hooks/auth/auth";

const schema = yup.object({
    email: yup.string().email().required(),
});
type FormValues = yup.InferType<typeof schema>;

export default function SendEmailFP({
                                        onSuccess,
                                    }: {
    onSuccess: (email: string) => void;
}) {
    const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: yupResolver(schema),
    });

    const { mutate: sendCode, isPending } = useSendPasswordRecoveryCode();

    const onSubmit = (v: FormValues) => {
        sendCode(
            { email: v.email },
            {
                onSuccess: () => {
                    toastSuccess("Recovery code sent!");
                    onSuccess(v.email);
                },
                onError: (e) => toastError(e.message),
            },
        );
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-8 px-5 md:px-16 space-y-6">
                    <div className="space-y-2">
                        <label className="text-brandDarkGray text-sm">Email</label>
                        <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    size="large"
                                    placeholder="your email"
                                    status={errors.email ? 'error' : ''}
                                    className="hover:border-brandBlue-darkest"
                                />
                            )}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-[0.8rem] mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <Button
                        loading={isPending}
                        htmlType="submit"
                        size="large"
                        type="primary"
                        block
                        className="bg-brandBlue-darkest hover:bg-brandBlue-dark !border-none"
                    >
                        Send code
                    </Button>
                </div>
            </form>
        </div>
    );
}