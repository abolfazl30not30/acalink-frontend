/* ───────── components/apply/ProfileStep.tsx ───────── */
"use client";
import React, { useEffect } from "react";
import { Button, Form, Input, Select, Spin } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

/* Profile hooks */
import { useGetProfile } from "@/hooks/profile/useGetProfile";
import { useUpdateProfile } from "@/hooks/profile/useUpdateProfile";
import {CountrySelect} from "@/components/panel/profile/CountrySelect";
import {DegreeSelect} from "@/components/panel/profile/DegreeSelect";
import {UniversitySelect} from "@/components/panel/profile/UniversitySelect";
import {DepartmentSelect} from "@/components/panel/profile/DepartmentSelect";
import {MajorSelect} from "@/components/panel/profile/MajorSelect";



const schema = yup.object({
    firstName: yup.string().required(),
    lastName : yup.string().required(),
    country  : yup.string().required(),
    gender   : yup.string().required(),
    degree   : yup.string().required(),
    university: yup.string().required(),
    department: yup.string().required(),
    major     : yup.string().required(),
});

export type ProfileFields = yup.InferType<typeof schema>;

type Props = { onDone: () => void };

const ProfileStep: React.FC<Props> = ({ onDone }) => {

    const {
        control,
        handleSubmit,
        reset,
        watch,
        resetField,
        formState: { isSubmitting },
    } = useForm<ProfileFields>({
        resolver: yupResolver(schema),
    });


    const { data, isFetching } = useGetProfile();
    useEffect(() => {
        if (!data) return;
        reset({
            firstName  : data.name       ?? "",
            lastName   : data.family     ?? "",
            country    : data.countryId ? String(data.countryId) : undefined,
            gender     : data.gender === 0 ? "male" : "female",
            degree     : data.universityDegree
                ? String(data.universityDegree)
                : undefined,
            university : data.universityId
                ? String(data.universityId)
                : undefined,
            department : data.universityDepartmentId
                ? String(data.universityDepartmentId)
                : undefined,
            major      : data.universityMajorId
                ? String(data.universityMajorId)
                : undefined,
        });
    }, [data, reset]);

    /* mutation */
    const updateProfile = useUpdateProfile();

    /* ─── dependent selects ─── */
    const selectedUniversity = watch("university");
    useEffect(() => {
        resetField("department");
    }, [selectedUniversity, resetField]);

    const onSubmit = async (values: ProfileFields) => {
        await updateProfile.mutateAsync({
            /* Server expects FormData; اینجا فقط فیلدهای ساده را می‌فرستیم */
            formData: objectToFormData({
                Name                   : values.firstName,
                Family                 : values.lastName,
                CountryId              : values.country,
                Gender                 : values.gender === "male" ? 0 : 1,
                UniversityId           : values.university,
                UniversityDegree       : values.degree,
                UniversityDepartmentId : values.department,
                UniversityMajorId      : values.major,
            }),
        });
        onDone();          // اجازه بده مرحلهٔ بعد باز شود
    };

    if (isFetching) return <Spin className="mx-auto my-10" />;

    return (
        <Form className="relative" layout="vertical" onFinish={handleSubmit(onSubmit)}>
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

            <div>
                <Controller
                    name="country"
                    control={control}
                    render={({field, fieldState: {error}}) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <CountrySelect {...field} allowClear size="large" variant="filled" placeholder="Country"/>
                        </Form.Item>
                    )}
                />
            </div>
            <div>
                <Controller
                    name="gender"
                    control={control}
                    render={({field, fieldState: {error}}) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <Select {...field} size="large" variant="filled" placeholder="Gender">
                                <Select.Option value="male">Male</Select.Option>
                                <Select.Option value="female">Female</Select.Option>
                            </Select>
                        </Form.Item>
                    )}
                />
            </div>
            <div>
                <Controller
                    name="degree"
                    control={control}
                    render={({field, fieldState: {error}}) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <DegreeSelect {...field} allowClear size="large" variant="filled" placeholder="Degree"/>
                        </Form.Item>
                    )}
                />
            </div>
            <div>
                <Controller
                    name="university"
                    control={control}
                    render={({field, fieldState: {error}}) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <UniversitySelect {...field} allowClear size="large" variant="filled"/>
                        </Form.Item>
                    )}
                />
            </div>
            <div>
                <Controller
                    name="department"
                    control={control}
                    render={({field, fieldState: {error}}) => (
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
            </div>
            <div>
                <Controller
                    name="major"
                    control={control}
                    render={({field, fieldState: {error}}) => (
                        <Form.Item validateStatus={error ? "error" : ""} help={error?.message}>
                            <MajorSelect placeholder="Major" {...field} allowClear size="large" variant="filled"/>
                        </Form.Item>
                    )}
                />
            </div>

            <Button
                htmlType="submit"
                size="large"
                type="primary"
                loading={isSubmitting || updateProfile.isPending}
                className="!absolute !-bottom-[6.5rem] !right-0 !px-5 mt-4">
                Next
            </Button>
        </Form>
    );
};

export default ProfileStep;

function objectToFormData(obj: Record<string, any>): FormData {
    const fd = new FormData();
    Object.entries(obj).forEach(([k, v]) => fd.append(k, String(v)));
    return fd;
}
