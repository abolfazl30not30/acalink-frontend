"use client"
import { Input, Button } from 'antd';
import {IoArrowBack, IoClose} from 'react-icons/io5';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {ForgotPasswordProps} from "@/types/types";

const formSchema = yup.object({
    code: yup
        .string()
        .required('code is required'),
});

type FormValues = yup.InferType<typeof formSchema>;

export default function OTPCodeFP({ step, setStep }: ForgotPasswordProps) {
    const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: yupResolver(formSchema),
    });

    const onSubmit = (data: FormValues) => {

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
                            render={({ field }) => (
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
                    </div>

                    <Button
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