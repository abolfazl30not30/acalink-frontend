"use client"
import React from "react";
import { Form, Input, Select, Checkbox, Upload, Button, Avatar } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { UploadOutlined, UserOutlined, CameraOutlined } from '@ant-design/icons';

const schema = yup.object().shape({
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
    cv: yup.mixed().required(),
    skills: yup.array().min(2).max(4).optional(),
});

const ProfileForm = () => {
    const { control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data) => console.log(data);

    return (
        <Form
            layout="vertical"
            onFinish={handleSubmit(onSubmit)}
            className="mx-auto"
        >
            {/* Profile Image Upload */}
            <div className="flex mb-8 gap-10">
                <Upload
                    name="avatar"
                    listType="picture-circle"
                    showUploadList={false}
                    className="block"
                >
                    <Avatar
                        size={100}
                        icon={<UserOutlined />}
                        className="bg-brandBlue/10 border-2 border-brandBlue"
                    />
                    <div className="absolute bottom-0 right-0 bg-brandBlue p-2 rounded-full">
                        <CameraOutlined className="text-white" />
                    </div>
                </Upload>
                <div className="flex items-center">
                    <h3 className="text-brandBlue text-xl">fatemeh.behzadppoor79@gmail.com</h3>
                </div>
            </div>

            {/* Info Section */}
            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">Info</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Controller
                        name="firstName"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="First Name"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="lastName"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Last Name"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Controller
                        name="country"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Country"
                                    className="bg-gray-50"
                                >
                                    <Select.Option value="usa">USA</Select.Option>
                                </Select>
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="gender"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Gender"
                                    className="bg-gray-50"
                                >
                                    <Select.Option value="male">Male</Select.Option>
                                    <Select.Option value="female">Female</Select.Option>
                                </Select>
                            </Form.Item>
                        )}
                    />
                </div>
            </div>

            {/* Education Section */}
            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">Highest level of education</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Controller
                        name="degree"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Degree"
                                    className="bg-gray-50"
                                >
                                    <Select.Option value="bsc">Bachelor's</Select.Option>
                                </Select>
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="university"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="University"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Controller
                        name="department"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Department"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="major"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Major"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                </div>
            </div>

            {/* Application Section */}
            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">Intend to apply for</h3>
                <Controller
                    name="applyFor"
                    control={control}
                    render={({ field }) => (
                        <Checkbox.Group {...field} className="grid grid-cols-2 gap-4">
                            {['Bachelor’s', 'Master’s', 'Doctorate', 'Postdoc', 'Other'].map((option) => (
                                <Checkbox
                                    key={option}
                                    value={option.toLowerCase()}
                                    className="border-gray-300"
                                >
                                    {option}
                                </Checkbox>
                            ))}
                        </Checkbox.Group>
                    )}
                />
            </div>

            {/* CV Upload */}
            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">CV</h3>
                <Controller
                    name="cv"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item
                            validateStatus={error ? "error" : ""}
                            help={error?.message}
                        >
                            <Upload
                                {...field}
                                beforeUpload={() => false}
                                accept=".doc,.docx,.pdf"
                                maxCount={1}
                            >
                                <Button
                                    icon={<UploadOutlined />}
                                    className="bg-brandBlue text-white hover:bg-brandBlue/90"
                                >
                                    Upload (DOC, DOCX, PDF, 2MB)
                                </Button>
                            </Upload>
                        </Form.Item>
                    )}
                />
            </div>

            {/* Skills Section */}
            <div className="mb-6">
                <h3 className="text-lg text-brandBlack mb-4">Skills & Interests</h3>
                <Controller
                    name="skills"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                        <Form.Item
                            validateStatus={error ? "error" : ""}
                            help={error?.message}
                        >
                            <Checkbox.Group {...field} className="grid gap-2">
                                {['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4'].map((skill) => (
                                    <Checkbox
                                        key={skill}
                                        value={skill}
                                        className="border-gray-300"
                                    >
                                        {skill}
                                    </Checkbox>
                                ))}
                                <Button type="dashed" className="w-max mt-2">
                                    + Add skill
                                </Button>
                            </Checkbox.Group>
                        </Form.Item>
                    )}
                />
            </div>

            <Button
                htmlType="submit"
                className="bg-brandBlue text-white hover:bg-brandBlue/90 w-full"
                size="large"
            >
                Save
            </Button>
        </Form>
    );
};

export default ProfileForm;


