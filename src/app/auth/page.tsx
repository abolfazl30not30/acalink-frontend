"use client"
import { Input, Button, Checkbox, Divider, message } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { FcGoogle } from 'react-icons/fc';
import { IoClose } from 'react-icons/io5';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useState} from "react";
import { signIn } from "next-auth/react";
import {useRouter} from "next/navigation";

const formSchema = yup.object({
    email: yup
        .string()
        .email('Please enter a valid email')
        .required('Email is required'),
    password: yup
        .string()
        .required('Password is required'),
    remember: yup.boolean().optional()
});

type FormValues = yup.InferType<typeof formSchema>;

export default function Auth() {
    const [loading, setLoading] = useState(false);
    const router = useRouter()
    const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: yupResolver(formSchema),
        defaultValues: { remember: false }
    });

    const onSubmit = async (data: FormValues) => {

        try {
            setLoading(true)
            message.loading({ content: "Processing...", key: "auth" });
            data
            const res = await signIn("credentials", {
                email:data.email,
                password:data.password,
                redirect:false
            });
            setLoading(false)
            if (res?.error) throw new Error(res.error);
            message.success({ content: "Welcome!", key: "auth" });
            router.replace("/panel/profile");
        } catch (err: any) {
            message.error({ content: err.message, key: "auth" });
        }
    };

    return (
        <div className="p-5 pb-20 w-full md:w-1/3 bg-white rounded">
            <div className='flex justify-end'>
                <Link href="/" className='text-brandGray-darkest text-xl hover:text-brandGray-dark'>
                    <IoClose />
                </Link>
            </div>

            <div className="flex justify-center">
                <span className="pb-1 font-[500] text-3xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">AcaLink</span>
            </div>

            <div className="mt-6 flex justify-center">
                <p className="text-brandDarkGray text-xl">Sign in / Sign up for students</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-8 px-16 space-y-6">
                    {/* Email Input */}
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

                    {/* Password Input */}
                    <div className="space-y-2">
                        <label className="text-brandDarkGray text-sm">Password</label>
                        <Controller
                            name="password"
                            control={control}
                            render={({ field }) => (
                                <Input.Password
                                    {...field}
                                    size="large"
                                    placeholder="input password"
                                    status={errors.password ? 'error' : ''}
                                    iconRender={(visible) => visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />}
                                    className="hover:border-brandBlue-darkest"
                                />
                            )}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-[0.8rem] mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    <div className="flex justify-between items-center">
                        <Controller
                            name="remember"
                            control={control}
                            render={({ field }) => (
                                <Checkbox
                                    checked={field.value}
                                    onChange={field.onChange}
                                    className="!text-brandDarkGray"
                                >
                                    Remember me
                                </Checkbox>
                            )}
                        />
                        <Link
                            href="/auth/forgot-password"
                            className="text-brandBlue hover:text-brandBlue-darkest text-sm"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <Button
                        loading={loading}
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

            <Divider className="!text-brandGray my-8">
                OR
            </Divider>

            <div className="px-16 space-y-4">
                <Button
                    size="large"
                    block
                    className="!text-brandDarkGray-darkest flex items-center justify-center gap-2 hover:border-brandBlue-darkest"
                >
                    <FcGoogle className="text-xl" />
                    <span>Continue with Google</span>
                </Button>
            </div>

            <p className="text-center text-brandDarkGray text-sm mt-5">
                If you are a professor{'  '}
                <Link
                    href="/auth"
                    className="text-brandBlue hover:text-brandBlue-darkest"
                >
                    please sign up here
                </Link>
            </p>
        </div>
    );
}