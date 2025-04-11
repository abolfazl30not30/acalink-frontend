"use client"
import {Button, Input} from 'antd';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useEffect, useState} from "react";

const formSchema = yup.object({
    code: yup
        .string()
        .required('code is required'),
});

type FormValues = yup.InferType<typeof formSchema>;

export default function OTPCodeFP() {

    const [timer, setTimer] = useState(120);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const {control, handleSubmit, formState: {errors}} = useForm<FormValues>({
        resolver: yupResolver(formSchema),
    });

    const onSubmit = (data: FormValues) => {
        console.log(data)
    };

    const handleResendCode = () =>{
        setTimer(120)
    }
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
                                onClick={handleResendCode}
                            >
                                Resend Code
                            </Button>
                            <div>
                            <span className="text-brandBlue p-3">
                                {`${formatTime(timer)}`}
                            </span>
                            </div>
                        </div>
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