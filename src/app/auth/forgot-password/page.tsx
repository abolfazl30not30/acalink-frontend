"use client"
import { Button, Divider } from 'antd';
import { FcGoogle } from 'react-icons/fc';
import {useState} from "react";
import SendEmailFP from "@/components/auth/forgotPassword/SendEmailFP";
import OTPCodeFP from "@/components/auth/forgotPassword/OTPCodeFP";
import {IoArrowBack, IoClose} from "react-icons/io5";
import Link from "next/link";

export default function auth() {
    const [step,setStep] = useState<'email' | 'code'>('email');

    return (
        <div className="p-5 pb-20 w-full md:w-1/3 bg-white rounded">
            <div className='flex justify-between'>
                <div>
                    {step === "email" ? (
                        <Link href="/auth" className='text-brandGray-darkest text-xl hover:text-brandGray-dark'>
                            <IoArrowBack />
                        </Link>
                    ):(
                        <button onClick={()=>setStep("email")} className='text-brandGray-darkest text-xl hover:text-brandGray-dark'>
                            <IoArrowBack />
                        </button>
                    )
                    }
                </div>
                <Link href="/" className='text-brandGray-darkest text-xl hover:text-brandGray-dark'>
                    <IoClose />
                </Link>

            </div>

            <div className="flex justify-center">
                <span className="pb-1 font-[500] text-3xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">AcaLink</span>
            </div>

            <div className="mt-6 flex justify-center">
                <p className="text-brandDarkGray text-xl">Forgot password?</p>
            </div>

            <div>
                {
                    step === "email" ? (
                        <SendEmailFP  step={step} setStep={setStep}/>
                    ) : (
                        <OTPCodeFP  step={step} setStep={setStep}/>
                    )
                }
            </div>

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
        </div>
    );
}