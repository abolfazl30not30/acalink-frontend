/* -----------------------------------------------------------
   src/app/(auth)/sign-up/page.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Button,
    Divider,
    Input,
} from "antd";
import { IoClose } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { toastSuccess, toastError } from "@/lib/toast";

/* ───────── validation ───────── */
const passwordRules =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{};':"\\|,.<>/?-]).{8,}$/;

const schema = yup.object({
    email: yup.string().email("Please enter a valid email").required("Email is required"),
    password: yup
        .string()
        .matches(passwordRules, "8+ chars, upper, lower, number & symbol")
        .required("Password is required"),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords must match")
        .required("Password confirmation is required"),
});

type RegisterForm = yup.InferType<typeof schema>;
type Step = "form" | "otp";

/* ----------------------------------------------------------- */
/* Component                                                   */
/* ----------------------------------------------------------- */
export default function SignUpPage() {
    const router = useRouter();

    /* step control */
    const [step, setStep] = useState<Step>("form");
    const [email, setEmail] = useState<string>("");

    /* RHF */
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterForm>({
        resolver: yupResolver(schema),
    });

    const [loading, setLoading] = useState(false);

    /* register then show OTP step */
    const onSubmit = async (v: RegisterForm) => {
        try {
            setLoading(true);
            const res = await fetch("http://localhost:5000/api/Auth/Register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: v.email,
                    password: v.password,
                    confirmPassword: v.confirmPassword,
                }),
            });

            if (!res.ok) throw new Error("Could not register");

            toastSuccess("Code sent to your email");
            setEmail(v.email);
            setStep("otp");
        } catch (err: any) {
            toastError(err.message ?? "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    /* resend */
    const resend = async (mail: string) => {
        try {
            await fetch("http://localhost:5000/api/Auth/SendConfirmationEmail", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: mail }),
            });
            toastSuccess("A new code was sent");
        } catch {
            toastError("Could not resend email");
        }
    };

    /* confirm */
    const confirm = async (code: string) => {
        try {
            setLoading(true);
            const qp = new URLSearchParams({ Email: email, Token: code });
            const res = await fetch(`http://localhost:5000/api/Auth/ConfirmEmail?${qp.toString()}`);
            if (!res.ok) throw new Error("Wrong code");
            toastSuccess("Account confirmed – you can now sign in");
            router.replace("/sign-in");
        } catch (err: any) {
            toastError(err.message ?? "Confirmation failed");
        } finally {
            setLoading(false);
        }
    };

    /* ------------------- OTP step ------------------- */
    if (step === "otp") {
        return (
            <div className="p-5 pb-16 w-full md:w-1/3 bg-white rounded">
                <div className="flex justify-end">
                    <Link href="/" className="text-brandGray-darkest text-xl hover:text-brandGray-dark">
                        <IoClose />
                    </Link>
                </div>

                <h2 className="text-center text-brandBlue-darkest text-2xl font-medium">
                    Enter the 6-digit code
                </h2>
                <p className="text-center text-brandGray mt-2">
                    We emailed a code to <span className="font-semibold">{email}</span>
                </p>

                <OTPBlock
                    loading={loading}
                    onConfirm={confirm}
                    onResend={() => resend(email)}
                />
            </div>
        );
    }

    /* ------------------- Register form ------------------- */
    return (
        <div className="p-5 pb-20 w-full md:w-1/3 bg-white rounded">
            <div className="flex justify-end">
                <Link href="/" className="text-brandGray-darkest text-xl hover:text-brandGray-dark">
                    <IoClose />
                </Link>
            </div>

            <div className="flex justify-center">
        <span className="pb-1 font-[500] text-3xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">
          AcaLink
        </span>
            </div>

            <div className="mt-6 flex justify-center">
                <p className="text-brandDarkGray text-xl">Sign-up for students</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-8 px-16 space-y-6">
                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-brandDarkGray text-sm">Email</label>
                        <Controller
                            control={control}
                            name="email"
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    size="large"
                                    placeholder="your email"
                                    status={errors.email ? "error" : ""}
                                    className="hover:border-brandBlue-darkest"
                                />
                            )}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-[0.8rem] mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <label className="text-brandDarkGray text-sm">Password</label>
                        <Controller
                            control={control}
                            name="password"
                            render={({ field }) => (
                                <Input.Password
                                    {...field}
                                    size="large"
                                    placeholder="password"
                                    status={errors.password ? "error" : ""}
                                    iconRender={(v) => (v ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                    className="hover:border-brandBlue-darkest"
                                />
                            )}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-[0.8rem] mt-1">{errors.password.message}</p>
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
                                    iconRender={(v) => (v ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                    className="hover:border-brandBlue-darkest"
                                />
                            )}
                        />
                        {errors.confirmPassword && (
                            <p className="text-red-500 text-[0.8rem] mt-1">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    <Button
                        loading={loading}
                        htmlType="submit"
                        size="large"
                        type="primary"
                        block
                        className="bg-brandBlue-darkest hover:bg-brandBlue-dark !border-none"
                    >
                        Sign up
                    </Button>
                </div>
            </form>

            <Divider className="!text-brandGray my-8">OR</Divider>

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
                Already have an account?{" "}
                <Link href="/sign-in" className="text-brandBlue hover:text-brandBlue-darkest">
                    Sign in
                </Link>
            </p>
        </div>
    );
}

/* -----------------------------------------------------------
   OTP block (6-digit confirmation)
   ----------------------------------------------------------- */
function OTPBlock({
                      loading,
                      onConfirm,
                      onResend,
                  }: {
    loading: boolean;
    onConfirm: (code: string) => void;
    onResend: () => void;
}) {
    const [timer, setTimer] = useState(120);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<{ code: string }>({
        resolver: yupResolver(
            yup.object({ code: yup.string().required("Code is required") })
        ),
    });

    /* countdown */
    useEffect(() => {
        const id = setInterval(() => setTimer((t) => Math.max(t - 1, 0)), 1000);
        return () => clearInterval(id);
    }, []);

    const fmt = (s: number) =>
        `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

    return (
        <form onSubmit={handleSubmit((v) => onConfirm(v.code))}>
            <div className="mt-8 px-16 space-y-6">
                <div className="space-y-2">
                    <label className="text-brandDarkGray text-sm">Code</label>
                    <Controller
                        control={control}
                        name="code"
                        render={({ field }) => (
                            <Input
                                {...field}
                                size="large"
                                placeholder="6-digit code"
                                status={errors.code ? "error" : ""}
                            />
                        )}
                    />
                    {errors.code && (
                        <p className="text-red-500 text-[0.8rem] mt-1">{errors.code.message}</p>
                    )}
                </div>

                <div className="flex justify-between items-center">
                    <Button
                        type="link"
                        disabled={timer > 0}
                        className={`!text-[1rem] ${
                            timer ? "!text-brandGray" : "!text-brandBlue-darkest"
                        } hover:!text-brandBlue-dark`}
                        onClick={() => {
                            onResend();
                            setTimer(120);
                        }}
                    >
                        Resend Code
                    </Button>
                    <span className="text-brandBlue">{fmt(timer)}</span>
                </div>

                <Button
                    htmlType="submit"
                    size="large"
                    type="primary"
                    block
                    loading={loading}
                    className="bg-brandBlue-darkest hover:bg-brandBlue-dark !border-none"
                >
                    Verify
                </Button>
            </div>
        </form>
    );
}
