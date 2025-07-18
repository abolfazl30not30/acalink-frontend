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
    universityName:string;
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

export interface Country {
    countryId: number;
    name: string;
}

// src/types/position.ts   (imported into your barrel if you like)
export interface Position {
    positionId: number;
    title: string;
    description: string;
    countryName: string;
    cityName: string;
    universityName: string;
    universityDepartmentName: string;
    startDateTime: string;
    endDateTime: string;
    hasFund: boolean;
    professorName: string;
}

export interface PaginationInfo {
    totalPage: number;
    pageSize: number;
    pageNumber: number;
}

export interface PositionsResponse {
    positions: Position[];
    pagination: PaginationInfo;
}

export interface SearchParams {
    Text?: string;
    Programs?: string;
    HasFund?: string;
    CountryIds?: string;
    UniversityIds?: string;
    UniversityDepartmentIds?: string;
    EndDateTime?: string;
    Sort?: "1" | "2" | "3";
}

/** New for bookmarks endpoint: same response shape as /search */
export interface BookmarksResponse extends PositionsResponse {}

/** Payloads */
export type NotInterestedPayload = number; // just the positionId
export interface ReportPositionPayload {
    type: number;
    positionId: number;
    explanation: string;
}

export interface ReportPositionType {
    reportPositionTypeId: number;
    name: string;
}

// src/types/profile.ts
export interface ServerProfile {
    avatar: string | null;
    email: string;
    name: string;
    family: string;
    countryId: number;
    countryName: string;
    gender: 0 | 1;
    universityId: number;
    universityName: string;
    universityDegree: number;
    universityDegreeName: string;
    universityDepartmentId: number;
    universityDepartmentName: string;
    universityMajorId: number;
    universityMajorName: string;
    intendToApplyForUniversityDegree: number | null;
    intendToApplyForUniversityDegreeName: string | null;
    cv: string | null;
    skills: { id: number; title: string }[];
}
export interface EditProfilePayload {
    formData: FormData;
}



export enum NotificationType {
    CompleteProfile     = 0,
    HotMatch            = 1,
    ApplicationSent     = 2,
    RecommendedPosition = 3,
    ApplicationViewed   = 4,
}

export interface NotificationItem {
    notificationId: number;
    title:          string;
    description:    string;
    type:           NotificationType;
    metadata:       Record<string, unknown> | null;
    isRead:         boolean;
    creationDateTime: string;
}

export interface SettingsDTO {
    isRecommendedPositionNotificationEnabled: boolean;
    isRecommendedPositionEmailEnabled:        boolean;
    isMessagesFromProfessorsNotificationEnabled: boolean;
    isMessagesFromProfessorsEmailEnabled:        boolean;
    /** 0 = Public, 1 = Private */
    profileVisibility: 0 | 1;
}

export interface TicketReply {
    professorId: number | null;
    studentId:   number | null;
    message:     string;
    file:        string | null;
}

export interface Ticket {
    ticketId:            number;
    professorId:         number;
    professorName:       string;
    lastReplyMessage:    string;
    creationDateTime:    string;
    isStarred:           boolean;
    isRead:              boolean;
    canReply:            boolean;
    ticketReplyResults?: TicketReply[];
}

export interface TicketMode {
    ticketSearchModeId: number;
    name:               string;
}

export interface TicketListParams {
    pageSize:   number;
    pageNumber: number;
    message?:   string;
    mode?:      number;
}

// --- PositionApply ---------------------------------------------------------

export interface PositionApply {
    positionApplyId: number;
    positionId: number;
    positionTitle: string;
    countryName: string;
    universityName: string;
    status: number;
    statusName: string;
    creationDateTime: string;
}


export interface PositionApplyDocumentType {
    positionApplyDocumentTypeId: number;
    name: string;
}



export interface ApplyPositionPayload {
    formData: FormData;
}



export interface GetPositionAppliesQuery {
    pageSize?: number;
    pageNumber?: number;
    search?: string;
}

// --- Auth ----------------------------------------------------

/** POST /api/Auth/Register */
export interface RegisterPayload {
    email: string;
    password: string;
    confirmPassword: string;
}

/** POST /api/Auth/SendConfirmationEmail */
export interface SendConfirmationEmailPayload {
    email: string;
}

/** GET /api/Auth/ConfirmEmail?Email=...&Token=... */
export interface ConfirmEmailParams {
    email: string;
    token: string;
}

// --- Password Recovery / Change -------------------------------------------

/** POST /api/Auth/SendPasswordRecoveryCode */
export interface SendPasswordRecoveryCodePayload {
    email: string;
}

/** POST /api/Auth/IsPasswordRecoveryCodeValid */
export interface VerifyRecoveryCodePayload {
    email: string;
    recoveryCode: string;
}

/** POST /api/Auth/RecoveryPassword */
export interface RecoverPasswordPayload {
    email: string;
    password: string;
    recoveryCode: string;
}

/** POST /api/Auth/ChangePassword */
export interface ChangePasswordPayload {
    currentPassword: string;
    newPassword: string;
}

// Message Thread Item
export interface MessageThreadItem {
    threadId: string;
    messageId: number;
    professorId: number;
    studentId: number;
    senderName: string;
    receiverName: string;
    creationDateTime: string;
    isStarred: boolean;
    isRead: boolean;
    canReply: boolean;
    content: string;
    file: string | null;
    senderType:number;
}

// Message Summary (for GetAll)
export interface MessageSummary {
    threadId: string;
    messageId: number;
    professorId: number;
    studentId: number;
    senderName: string;
    receiverName: string;
    content: string;
    creationDateTime: string;
    isStarred: boolean;
    isRead: boolean;
    senderType:number;
}

// Query params for GetAll
export interface GetAllMessagesQuery {
    Content?: string;
    Mode?: number;
    SortByDesc?: boolean;
    pageSize?: number;
    pageNumber?: number;
}

// Payload for sending a message
export interface SendMessagePayload {
    formData: FormData;
}

// Message search modes
export interface SearchMode {
    messageSearchModeId: number;
    name: string;
}



