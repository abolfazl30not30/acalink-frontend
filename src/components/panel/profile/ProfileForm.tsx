"use client";

import React, { useEffect, useState } from "react";
import {
    Avatar,
    Button,
    Checkbox,
    Form,
    Input,
    Select,
    Tag,
    Upload,
    Spin,
    Modal,
} from "antd";
import { IoAddOutline } from "react-icons/io5";
import { FaFileLines } from "react-icons/fa6";
import { AiOutlineDelete } from "react-icons/ai";
import { UploadOutlined } from "@ant-design/icons";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Image from "next/image";

/* custom UI pieces */
import { CountrySelect } from "@/components/panel/profile/CountrySelect";
import { UniversitySelect } from "@/components/panel/profile/UniversitySelect";
import { DepartmentSelect } from "@/components/panel/profile/DepartmentSelect";
import { MajorSelect } from "@/components/panel/profile/MajorSelect";
import { DegreeSelect } from "@/components/panel/profile/DegreeSelect";

/* skill infinite-search */
import { useGetAllSkills } from "@/hooks/skill/useGetAllSkills";
import type { Skill } from "@/types/types";

/* profile I/O */
import { useGetProfile } from "@/hooks/profile/useGetProfile";
import { useUpdateProfile } from "@/hooks/profile/useUpdateProfile";
import { toastError, toastSuccess } from "@/lib/toast";
import {MdOutlineRemoveRedEye} from "react-icons/md";

/* ───────────────── validation schema ─────────────────────── */
const schema = yup.object({
    email: yup.string().email().required(),
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    country: yup.string().required(),
    gender: yup.string().required(),
    degree: yup.string().required(),
    university: yup.string().required(),
    department: yup.string().required(),
    major: yup.string().required(),
    applyFor: yup.array().optional(),
    cv: yup.mixed().optional(),
    skills: yup.array().min(2).max(4),
});

type FormValues = yup.InferType<typeof schema>;

/* ───────────────── component ─────────────────────────────── */
const ProfileForm: React.FC = () => {
    /* RHF setup */
    const {
        control,
        handleSubmit,
        setValue,
        watch,
        reset,
        resetField,
        formState: { isSubmitting },
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: { skills: [] },
    });

    /* ─── profile fetch -> hydrate default values ─── */
    const { data: profile } = useGetProfile();

    /**
     * Helpers & state to manage server‑side avatar/CV that may be present *before*
     * the user changes anything. We treat them separately from the File objects
     * that come from <Upload/> so we can still send the correct flags during
     * submission (e.g. delete existing avatar without uploading a new one).
     */
    const [initialAvatar, setInitialAvatar] = useState<string | null>(null);
    const [initialCv, setInitialCv] = useState<string | null>(null);

    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarDeleted, setAvatarDeleted] = useState(false);

    const [cvFile, setCvFile] = useState<File | null>(null);
    const [cvDeleted, setCvDeleted] = useState(false);

    /* helper – turn nullable numbers → undefined | string */
    const id = (v: number | null | undefined) =>
        v === null || v === undefined ? undefined : String(v);

    useEffect(() => {
        if (!profile) return;

        /* hydrate form fields */
        reset({
            /* ─── plain text fields ─── */
            email: profile.email ?? "",
            firstName: profile.name ?? "",
            lastName: profile.family ?? "",

            /* ─── selects ─── */
            country: id(profile.countryId),
            gender:
                profile.gender === 0
                    ? "male"
                    : profile.gender === 1
                        ? "female"
                        : undefined,
            degree: id(profile.universityDegree),
            university: id(profile.universityId),
            department: id(profile.universityDepartmentId),
            major: id(profile.universityMajorId),

            /* ─── checkbox group ─── */
            applyFor:
                profile.intendToApplyForUniversityDegree !== null
                    ? [String(profile.intendToApplyForUniversityDegree)]
                    : [],

            /* ─── skills ─── */
            skills: (profile.skills ?? []).map((s) => String(s.id)),
        });

        /* hydrate media state */
        setInitialAvatar(profile.avatar ?? null);
        setInitialCv(profile.cv ?? null);
        setAvatarDeleted(false);
        setCvDeleted(false);
        setAvatarFile(null);
        setCvFile(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [profile]);

    /* ─── dependent selects ─── */
    const selectedUniversity = watch("university");
    useEffect(() => {
        resetField("department");
    }, [selectedUniversity, resetField]);

    /* ─── avatar handlers ─── */
    const beforeAvatar = (file: File) => {
        setAvatarFile(file);
        setAvatarDeleted(false);
        return false; // prevent auto-upload
    };

    const removeAvatar = () => {
        /**
         * If an avatar *file* was chosen in this session just forget it. If the
         * avatar came from the server, mark it for deletion. Either way, clear
         * the preview.
         */
        if (avatarFile) {
            setAvatarFile(null);
        } else if (initialAvatar) {
            setAvatarDeleted(true);
            setInitialAvatar(null);
        }
    };

    /* ─── CV handlers ─── */
    const beforeCV = (file: File) => {
        setCvFile(file);
        setCvDeleted(false);
        return false;
    };

    const removeCv = () => {
        if (cvFile) {
            setCvFile(null);
        } else if (initialCv) {
            setCvDeleted(true);
            setInitialCv(null);
        }
    };

    /* ─── skill infinite select ─── */
    const skills = watch("skills") ?? [];
    const {
        data: skillsData,
        isLoading: isSkillsLoading,
        isFetchingNextPage: isSkillsFetchingNext,
        hasNextPage: hasMoreSkills,
        fetchNextPage: fetchMoreSkills,
    } = useGetAllSkills(50);

    const allSkills = (skillsData?.pages.flat() ?? []) as Skill[];
    const availableSkills = allSkills.filter(
        (s) => !skills.includes(String(s.skillId))
    );

    const addSkill = (id: string) => {
        if (skills.length < 4) setValue("skills", [...skills, id]);
    };
    const removeSkill = (id: string) =>
        setValue("skills", skills.filter((s) => s !== id));

    const onSkillScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
        const t = e.currentTarget;
        if (
            t.scrollTop + t.clientHeight >= t.scrollHeight - 50 &&
            hasMoreSkills &&
            !isSkillsFetchingNext
        )
            fetchMoreSkills();
    };

    const [previewOpen, setPreviewOpen] = useState(false);

    /* ─── mutation ─── */
    const updateProfile = useUpdateProfile();

    /* ─── submit ─── */
    const onSubmit = async (v: FormValues) => {
        const fd = new FormData();

        /** Avatar **/
        if (avatarFile) {
            fd.append("Avatar", avatarFile);
        }
        fd.append("IsAvatarDeleted", String(avatarDeleted));

        /** CV **/
        if (cvFile) {
            fd.append("CV", cvFile);
        }
        fd.append("IsCVDeleted", String(cvDeleted));

        /* other fields */
        fd.append("Name", v.firstName);
        fd.append("Family", v.lastName);
        fd.append("CountryId", v.country);
        fd.append("Gender", v.gender === "male" ? "0" : "1");
        fd.append("UniversityId", v.university);
        fd.append("UniversityDegree", v.degree);
        fd.append("UniversityDepartmentId", v.department);
        fd.append("UniversityMajorId", v.major);

        if (v.applyFor?.length) {
            fd.append("IntendToApplyForUniversityDegree", v.applyFor[0]);
        }

        if (v.skills?.length) {
            v.skills.forEach((id) => fd.append("SkillIds", id));
        }

        try {
            await updateProfile.mutateAsync({ formData: fd });
            toastSuccess("Profile saved");
            /* On success, treat uploaded media as the new initial state */
            if (avatarFile) {
                setInitialAvatar(URL.createObjectURL(avatarFile));
                setAvatarFile(null);
            }
            if (cvFile) {
                setInitialCv(cvFile.name);
                setCvFile(null);
            }
            setAvatarDeleted(false);
            setCvDeleted(false);
        } catch (err) {
            toastError((err as Error)?.message || "Could not save profile, try again.");
        }
    };

    /* ─── RENDER ─── */
    return (
        <Form layout="vertical" onFinish={handleSubmit(onSubmit)} className="mx-auto">
            {/* ───────── Avatar + email line ───────── */}
            <div className="flex flex-col md:flex-row items-center mb-8 gap-10">
                <div>
                    {/* Priorities: 1) chosen File, 2) existing avatar URL, 3) empty uploader */}
                    {avatarFile ? (
                        <AvatarPreview
                            src={URL.createObjectURL(avatarFile)}
                            onPreviewClick={() => setPreviewOpen(true)}
                            onRemove={removeAvatar}
                        />
                    ) : initialAvatar && !avatarDeleted ? (
                        <AvatarPreview
                            src={initialAvatar}
                            onPreviewClick={() => setPreviewOpen(true)}
                            onRemove={removeAvatar}
                        />
                    ) : (
                        <Upload
                            name="avatar"
                            listType="picture-circle"
                            showUploadList={false}
                            beforeUpload={beforeAvatar}
                            onRemove={removeAvatar}
                        >
                            <Avatar size={100} className="!bg-[#0000000A] border-2 border-brandBlue">
                                <div className="flex flex-col items-center justify-center text-brandGray-darkest">
                                    <IoAddOutline />
                                    <span className="text-sm">Profile Photo</span>
                                </div>
                            </Avatar>
                        </Upload>
                    )}

                    {/* big modal preview (works for both URL & File) */}
                    <Modal open={previewOpen} footer={null} onCancel={() => setPreviewOpen(false)}>
                        {avatarFile ? (
                            <Image alt="avatar preview" width={500} height={500} src={URL.createObjectURL(avatarFile)} className="w-full" />
                        ) : initialAvatar ? (
                            <Image alt="avatar preview"  width={500} height={500} src={initialAvatar} className="w-full" />
                        ) : null}
                    </Modal>
                </div>

                <h3 className="text-brandBlue text-xl">{profile?.email}</h3>
            </div>

            {/* ───────── Info section ───────── */}
            <h3 className="text-brandBlack text-lg mb-4">Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                    name="firstName"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <Input {...field} size="large" variant="filled" placeholder="First name" />
                        </Form.Item>
                    )}
                />
                <Controller
                    name="lastName"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <Input {...field} size="large" variant="filled" placeholder="Last name" />
                        </Form.Item>
                    )}
                />
            </div>

            {/* country / gender */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                    name="country"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <CountrySelect {...field} allowClear size="large" variant="filled" />
                        </Form.Item>
                    )}
                />
                <Controller
                    name="gender"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <Select {...field} size="large" variant="filled" placeholder="Gender">
                                <Select.Option value="male">Male</Select.Option>
                                <Select.Option value="female">Female</Select.Option>
                            </Select>
                        </Form.Item>
                    )}
                />
            </div>

            {/* ───────── Education section ───────── */}
            <h3 className="text-brandBlack text-lg mb-4">Highest level of education</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                    name="degree"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <DegreeSelect {...field} allowClear size="large" variant="filled" placeholder="Degree" />
                        </Form.Item>
                    )}
                />
                <Controller
                    name="university"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <UniversitySelect {...field} allowClear size="large" variant="filled" />
                        </Form.Item>
                    )}
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                    name="department"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <DepartmentSelect
                                {...field}
                                universityId={selectedUniversity}
                                allowClear
                                size="large"
                                variant="filled"
                            />
                        </Form.Item>
                    )}
                />
                <Controller
                    name="major"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <MajorSelect {...field} allowClear size="large" variant="filled" />
                        </Form.Item>
                    )}
                />
            </div>

            {/* ───────── intend to apply for ───────── */}
            <h3 className="text-brandBlack text-lg mb-4">Intend to apply for</h3>
            <Controller
                name="applyFor"
                control={control}
                render={({ field }) => (
                    <Checkbox.Group {...field} className="grid grid-cols-2 gap-4">
                        {["Bachelor’s", "Master’s", "Doctorate", "Postdoc", "Other"].map((o, i) => (
                            <Checkbox key={o} value={String(i)} className="border-gray-300">
                                {o}
                            </Checkbox>
                        ))}
                    </Checkbox.Group>
                )}
            />

            {/* ───────── CV upload ───────── */}
            <h3 className="text-brandBlack text-lg my-4">CV</h3>
            {cvFile ? (
                <CVPreview name={cvFile.name} onRemove={removeCv} />
            ) : initialCv && !cvDeleted ? (
                <CVPreview name={initialCv.split("/").pop() ?? "CV"} url={initialCv} onRemove={removeCv} />
            ) : (
                <Upload beforeUpload={beforeCV} accept=".doc,.docx,.pdf" maxCount={1}>
                    <Button icon={<UploadOutlined />}>Upload CV</Button>
                </Upload>
            )}

            {/* ───────── Skills ───────── */}
            <h3 className="text-brandBlack text-lg mt-8 mb-2">
                Skills &amp; Interests <span className="text-brandGray">(Min 2, Max 4)</span>
            </h3>
            <Controller
                name="skills"
                control={control}
                render={({ fieldState: { error } }) => (
                    <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                        <div className="flex flex-col gap-2">
                            <Select
                                value={null}
                                placeholder="+ Add skill"
                                size="large"
                                variant="filled"
                                onChange={addSkill}
                                onPopupScroll={onSkillScroll}
                                notFoundContent={isSkillsLoading ? <Spin size="small" /> : null}
                                loading={isSkillsFetchingNext}
                                className="w-52"
                                optionFilterProp="children"
                                options={availableSkills.map((s) => ({
                                    label: s.name,
                                    value: String(s.skillId),
                                }))}
                            />
                            <div className="flex flex-wrap gap-2">
                                {skills.map((id) => {
                                    const sk = allSkills.find((s) => String(s.skillId) === id);
                                    return (
                                        <Tag
                                            key={id}
                                            closable
                                            onClose={() => removeSkill(id)}
                                            className="!px-4 !py-2 !rounded-full !bg-white !border-brandBlue-darkest !text-brandBlue-darkest"
                                        >
                                            {sk?.name ?? id}
                                        </Tag>
                                    );
                                })}
                            </div>
                        </div>
                    </Form.Item>
                )}
            />

            {/* ───────── Submit ───────── */}
            <Button
                htmlType="submit"
                size="large"
                type="primary"
                loading={isSubmitting || updateProfile.isPending}
                className="!px-10"
            >
                Save
            </Button>
        </Form>
    );
};

export default ProfileForm;

/**
 * Reusable avatar preview with eye + trash actions so we don't repeat the same
 * markup for both local File preview and existing URL preview.
 */
const AvatarPreview: React.FC<{
    src: string;
    onPreviewClick: () => void;
    onRemove: () => void;
}> = ({ src, onPreviewClick, onRemove }) => (
    <div className="relative">
        <Avatar size={100} src={src} className="border-2 border-brandBlue object-cover" />
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            <Button shape="circle" size="small" icon={<MdOutlineRemoveRedEye />} onClick={onPreviewClick} />
            <Button shape="circle" danger size="small" icon={<AiOutlineDelete />} onClick={onRemove} />
        </div>
    </div>
);

/**
 * Simple wrapper to show a selected CV (either from server or local File) with a
 * delete icon and optional link.
 */
const CVPreview: React.FC<{ name: string; url?: string; onRemove: () => void }> = ({ name, url, onRemove }) => (
    <div className="md:w-1/2 border rounded py-2 px-3 flex justify-between items-center">
        <div className="flex items-center gap-5">
            <FaFileLines className="text-brandBlue-darkest text-2xl bg-[#F5F9FC] rounded p-2" />
            {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {name}
                </a>
            ) : (
                <span>{name}</span>
            )}
        </div>
        <Button type="link" danger icon={<AiOutlineDelete />} onClick={onRemove} />
    </div>
);
