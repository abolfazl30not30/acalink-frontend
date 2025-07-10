/* -----------------------------------------------------------
   src/app/(auth)/forgot-password/page.tsx
   ----------------------------------------------------------- */
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { IoArrowBack, IoClose } from "react-icons/io5";
import SendEmailFP from "@/components/auth/forgotPassword/SendEmailFP";
import OTPCodeFP from "@/components/auth/forgotPassword/OTPCodeFP";
import ResetPasswordFP from "@/components/auth/forgotPassword/ResetPasswordFP";

type Step = "email" | "code" | "reset";

export default function ForgotPassword() {
    const [step, setStep] = useState<Step>("email");

    /* refs ثابت برای نگه‌داشتن داده در مراحل مختلف */
    const emailRef = useRef<string>("");
    const codeRef = useRef<string>("");

    return (
        <div className="p-5 pb-20 w-full md:w-1/3 bg-white rounded">
            {/* بالا / ناوبری */}
            <div className="flex justify-between">
                <div>
                    {step === "email" ? (
                        <Link
                            href="/sign-in"
                            className="text-brandGray-darkest text-xl hover:text-brandGray-dark"
                        >
                            <IoArrowBack />
                        </Link>
                    ) : (
                        <button
                            onClick={() =>
                                setStep(step === "code" ? "email" : "code")
                            }
                            className="text-brandGray-darkest text-xl hover:text-brandGray-dark"
                        >
                            <IoArrowBack />
                        </button>
                    )}
                </div>
                <Link
                    href="/"
                    className="text-brandGray-darkest text-xl hover:text-brandGray-dark"
                >
                    <IoClose />
                </Link>
            </div>

            {/* لوگو */}
            <div className="flex justify-center">
        <span className="pb-1 font-[500] text-3xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">
          AcaLink
        </span>
            </div>

            <div className="mt-6 flex justify-center">
                <p className="text-brandDarkGray text-xl">Forgot password?</p>
            </div>

            {/* مراحل */}
            {step === "email" && (
                <SendEmailFP
                    onSuccess={(email) => {
                        emailRef.current = email;
                        setStep("code");
                    }}
                />
            )}

            {step === "code" && (
                <OTPCodeFP
                    email={emailRef.current}
                    onSuccess={(recoveryCode) => {
                        codeRef.current = recoveryCode;
                        setStep("reset");
                    }}
                    onBack={() => setStep("email")}
                />
            )}

            {step === "reset" && (
                <ResetPasswordFP
                    email={emailRef.current}
                    recoveryCode={codeRef.current}
                />
            )}
        </div>
    );
}
