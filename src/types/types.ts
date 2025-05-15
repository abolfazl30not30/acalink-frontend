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

// ─── User ────────────────────────────────────────────────────────────────
export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
}

export interface UpdateUserPayload {
    name?: string;
    email?: string;
}


// ─── University ────────────────────────────────────────────────────────────────
export interface University {
    universityId: string;
    name: string;
}

export interface UniversityResponse {
    data: University[];
    total: number;
    pageSize: number;
    pageNumber: number;
}

export interface Department {
    universityDepartmentId: number;
    name: string;
}

export interface Major {
    universityMajorId: number;
    name: string;
}

export interface Degree {
    universityDegreeId: number;
    name: string;
}

export interface Skill {
    skillId: number;
    name: string;
}