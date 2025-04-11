"use client"
import { Input, Button } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {ForgotPasswordProps} from "@/types/types";

const formSchema = yup.object({
    email: yup
        .string()
        .email('Please enter a valid email')
        .required('Email is required'),
});

type FormValues = yup.InferType<typeof formSchema>;

export default function SendEmailFP({ step, setStep }: ForgotPasswordProps) {
    const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: yupResolver(formSchema),
    });

    const onSubmit = (data: FormValues) => {
        console.log(data)
        console.log(step)
        setStep("code")
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-8 px-16 space-y-6">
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