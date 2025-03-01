import React from "react";

export interface ForgotPasswordProps {
    step: string;
    setStep: React.Dispatch<React.SetStateAction<'email' | 'code'>>;
}