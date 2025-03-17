"use client"
import React, {useEffect, useState} from "react";
import {Avatar, Button, Checkbox, Form, Input, Select, Upload} from 'antd';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { UploadOutlined} from '@ant-design/icons';
import { IoAddOutline } from "react-icons/io5";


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

type FormValues = yup.InferType<typeof schema>;

const ProfileForm = () => {
    const {control, handleSubmit, formState: {errors}} = useForm({
        resolver: yupResolver(schema),
    });

    const [countries, setCountries] = useState([]);
    useEffect(() => {
        fetch('/data/countries.json')
            .then((res) => res.json())
            .then((data) => setCountries(data))
            .catch((error) => console.error('Error fetching countries:', error));
    }, []);

    const onSubmit = (data: FormValues) => console.log(data);

    return (
        <Form
            layout="vertical"
            onFinish={handleSubmit(onSubmit)}
            className="mx-auto"
        >

            <div className="flex flex-col md:flex-row items-center  mb-8 gap-10">
                <Upload
                    name="avatar"
                    listType="picture-circle"
                    showUploadList={false}
                    className="block"
                >
                    <Avatar
                        size={100}
                        className="!bg-[#0000000A] border-2 border-brandBlue">
                        <div className="flex text-brandGray-darkest flex-col justify-center items-center">
                            <IoAddOutline />
                            <span className='text-sm'>Profile Photo</span>
                        </div>
                    </Avatar>

                </Upload>
                <div className="flex items-center">
                    <h3 className="text-brandBlue text-xl">fatemeh.behzadppoor79@gmail.com</h3>
                </div>
            </div>

            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Controller
                        name="firstName"
                        control={control}
                        render={({field, fieldState: {error}}) => (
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
                        render={({field, fieldState: {error}}) => (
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Controller
                        name="country"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    showSearch
                                    size="large"
                                    variant="filled"
                                    placeholder="Country"
                                    className="bg-gray-50"
                                    options={countries}
                                >
                                </Select>
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="gender"
                        control={control}
                        render={({field, fieldState: {error}}) => (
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

            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">Highest level of education</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Controller
                        name="degree"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Degree"
                                >
                                    <Select.Option value=""></Select.Option>
                                    <Select.Option value="associate">Associate's</Select.Option>
                                    <Select.Option value="bachelor">Bachelor's</Select.Option>
                                    <Select.Option value="master">Master's</Select.Option>
                                    <Select.Option value="phd">Doctorate</Select.Option>
                                    <Select.Option value="diploma">Diploma</Select.Option>
                                    <Select.Option value="certificate">Certificate</Select.Option>
                                </Select>
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="university"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="University"
                                />
                            </Form.Item>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Controller
                        name="department"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Department"
                                >
                                    <Select.Option value=""></Select.Option>
                                    <Select.Option value="Computer">Faculty of Computer</Select.Option>
                                </Select>
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="major"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Select
                                    {...field}
                                    size="large"
                                    variant="filled"
                                    placeholder="Major"
                                >
                                    <Select.Option value="ce">Computer engineering</Select.Option>
                                </Select>
                            </Form.Item>
                        )}
                    />
                </div>
            </div>

            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">Intend to apply for</h3>
                <Controller
                    name="applyFor"
                    control={control}
                    render={({field}) => (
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

            <div className="mb-6">
                <h3 className="text-brandBlack text-lg mb-4">CV</h3>
                <div className='flex gap-3'>
                    <Controller
                        name="cv"
                        control={control}
                        render={({field, fieldState: {error}}) => (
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
                                        color="primary" variant="outlined"
                                        icon={<UploadOutlined/>}
                                    >
                                        Upload
                                    </Button>
                                </Upload>
                            </Form.Item>
                        )}
                    />
                    <span className="mt-1 text-brandGray">
                        DOC, DOCX, PDF (2MB)
                    </span>
                </div>
            </div>

            <div className="mb-6">
                <div className='flex gap-3 '>
                    <h3 className="text-lg text-brandBlack mb-4">Skills & Interests</h3>
                    <span className="mt-1 text-brandGray" >(Min:2, Max:4)</span>
                </div>
                <Controller
                    name="skills"
                    control={control}
                    render={({field, fieldState: {error}}) => (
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
                                <Button color="primary" variant="dashed"  className="w-max mt-2">
                                    + Add skill
                                </Button>
                            </Checkbox.Group>
                        </Form.Item>
                    )}
                />
            </div>

            <Button
                htmlType="submit"
                className="!bg-brandBlue !text-white !px-10"
                size="large"
            >
                Save
            </Button>
        </Form>
    );
};

export default ProfileForm;


