import React from "react";

export interface ForgotPasswordProps {
    step: string;
    setStep: React.Dispatch<React.SetStateAction<'email' | 'code'>>;
}
export interface ApplicationDataType {
    key: string;
    positionTitle: string;
    country: string;
    institution: string;
    applyStatus: string;
    dateApplied: string;
}

export interface MessageDataType {
    key: string;
    from: string;
    to: string;
    message: string;
    date: string;
    starred: boolean;
    read: boolean;
}

export interface ReportModalProps {
    isModalOpen: boolean;
    setIsModalOpen: (value: boolean) => void;
    onClose?: () => void;
}