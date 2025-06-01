/* -----------------------------------------------------------
   src/components/panel/profile/ProfileForm.jsx
   ----------------------------------------------------------- */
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
} from "antd";
import {
    IoAddOutline
} from "react-icons/io5";
import { FaFileLines } from "react-icons/fa6";
import { AiOutlineDelete } from "react-icons/ai";
import { UploadOutlined } from "@ant-design/icons";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

/* custom UI pieces */
import { CountrySelect }    from "@/components/panel/profile/CountrySelect";
import { UniversitySelect } from "@/components/panel/profile/UniversitySelect";
import { DepartmentSelect } from "@/components/panel/profile/DepartmentSelect";
import { MajorSelect }      from "@/components/panel/profile/MajorSelect";
import { DegreeSelect }     from "@/components/panel/profile/DegreeSelect";

/* skill infinite-search */
import { useGetAllSkills }  from "@/hooks/skill/useGetAllSkills";
import type { Skill }       from "@/types/types";

/* profile I/O */
import { useGetProfile }    from "@/hooks/profile/useGetProfile";
import { useUpdateProfile } from "@/hooks/profile/useUpdateProfile";
import {toastError, toastSuccess} from "@/lib/toast";
import { Modal } from "antd";
import { MdOutlineRemoveRedEye } from "react-icons/md";

/* ───────────────── validation schema ─────────────────────── */
const schema = yup.object({
    email:       yup.string().email().required(),
    firstName:   yup.string().required(),
    lastName:    yup.string().required(),
    country:     yup.string().required(),
    gender:      yup.string().required(),
    degree:      yup.string().required(),
    university:  yup.string().required(),
    department:  yup.string().required(),
    major:       yup.string().required(),
    applyFor:    yup.array().optional(),
    cv:          yup.mixed().optional(),
    skills:      yup.array().min(2).max(4),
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
    useEffect(() => {
        if (!profile) return;
        reset({
            email:      profile.email,
            firstName:  profile.name,
            lastName:   profile.family,
            country:    String(profile.countryId),
            gender:     profile.gender === 0 ? "male" : "female",
            degree:     String(profile.universityDegree),
            university: String(profile.universityId),
            department: String(profile.universityDepartmentId),
            major:      String(profile.universityMajorId),
            applyFor:   profile.intendToApplyForUniversityDegree
                ? [String(profile.intendToApplyForUniversityDegree)]
                : [],
            cv:     undefined,
            skills: (profile.skills ?? []).map((s) => String(s.id))
        });
        /* eslint-disable-next-line react-hooks/exhaustive-deps */
    }, [profile]);

    /* ─── dependent selects ─── */
    const selectedUniversity = watch("university");
    useEffect(() => {
        resetField("department");
    }, [selectedUniversity, resetField]);

    /* ─── avatar & CV state ─── */
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarDeleted, setAvatarDeleted] = useState(false);

    const [cvFile, setCvFile] = useState<File | null>(null);
    const [cvDeleted, setCvDeleted] = useState(false);

    /* avatar <Upload> → File */
    const beforeAvatar = (f: File) => {
        setAvatarFile(f);
        setAvatarDeleted(false);
        return false; // stop auto-upload
    };
    const removeAvatar = () => {
        setAvatarFile(null);
        setAvatarDeleted(true);
    };

    /* CV <Upload> → File */
    const beforeCV = (f: File) => {
        setCvFile(f);
        setCvDeleted(false);
        return false;
    };
    const removeCv = () => {
        setCvFile(null);
        setCvDeleted(true);
    };

    /* ─── skill infinite select ─── */
    const skills      = watch("skills") ?? [];
    const {
        data: skillsData,
        isLoading: isSkillsLoading,
        isFetchingNextPage: isSkillsFetchingNext,
        hasNextPage: hasMoreSkills,
        fetchNextPage: fetchMoreSkills,
    } = useGetAllSkills(50);
    const allSkills       = (skillsData?.pages.flat() ?? []) as Skill[];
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

        if (avatarFile) fd.append("Avatar", avatarFile);
        fd.append("IsAvatarDeleted", String(avatarDeleted));

        if (cvFile) fd.append("CV", cvFile);
        fd.append("IsCVDeleted", String(cvDeleted));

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
            toastSuccess("Profile saved")
            setAvatarFile(null);
            setAvatarDeleted(false);
            setCvFile(null);
            setCvDeleted(false);
        } catch (err) {
            toastError((err as Error)?.message || "Could not save profile, try again.")
        }
    };

    /* ─── RENDER ─── */
    return (
        <Form
            layout="vertical"
            onFinish={handleSubmit(onSubmit)}
            className="mx-auto"
        >
            {/* ───────── Avatar + email line ───────── */}

            <div className="flex flex-col md:flex-row items-center mb-8 gap-10">
                <div>
                    {/* already-chosen image ⇢ show preview + actions */}
                    {avatarFile ? (
                        <div className="relative">
                            {/* avatar preview */}
                            <Avatar
                                size={100}
                                src={URL.createObjectURL(avatarFile)}
                                className="border-2 border-brandBlue object-cover"
                            />

                            {/* actions (eye + trash) */}
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                                <Button
                                    shape="circle"
                                    size="small"
                                    icon={<MdOutlineRemoveRedEye />}
                                    onClick={() => setPreviewOpen(true)}
                                />
                                <Button
                                    shape="circle"
                                    danger
                                    size="small"
                                    icon={<AiOutlineDelete />}
                                    onClick={removeAvatar}
                                />
                            </div>

                            {/* big modal preview */}
                            <Modal
                                open={previewOpen}
                                footer={null}
                                onCancel={() => setPreviewOpen(false)}
                            >
                                <img
                                    alt="avatar preview"
                                    src={URL.createObjectURL(avatarFile)}
                                    className="w-full"
                                />
                            </Modal>
                        </div>
                    ) : (
                        /* nothing chosen yet ⇢ show Upload wrapper */
                        <Upload
                            name="avatar"
                            listType="picture-circle"
                            showUploadList={false}
                            beforeUpload={beforeAvatar}
                            onRemove={removeAvatar}
                        >
                            <Avatar
                                size={100}
                                className="!bg-[#0000000A] border-2 border-brandBlue"
                            >
                                <div className="flex flex-col items-center justify-center text-brandGray-darkest">
                                    <IoAddOutline />
                                    <span className="text-sm">Profile Photo</span>
                                </div>
                            </Avatar>
                        </Upload>
                    )}
                </div>

                <h3 className="text-brandBlue text-xl">{profile?.email}</h3>
            </div>

            {/* ───────── Info section ───────── */}
            <h3 className="text-brandBlack text-lg mb-4">Info</h3>
            {/* name fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* first */}
                <Controller
                    name="firstName"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <Input {...field} size="large" variant="filled" placeholder="First name" />
                        </Form.Item>
                    )}
                />
                {/* last */}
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
            {/* degree / university */}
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
            {/* dept / major */}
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
                <div className="md:w-1/2 border rounded py-2 px-3 flex justify-between items-center">
                    <div className="flex items-center gap-5">
                        <FaFileLines className="text-brandBlue-darkest text-2xl bg-[#F5F9FC] rounded p-2" />
                        <span>{cvFile.name}</span>
                    </div>
                    <Button type="link" danger icon={<AiOutlineDelete />} onClick={removeCv} />
                </div>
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
