"use client"
import React, {useEffect, useState} from "react";
import {Avatar, Button, Checkbox, Form, Input, Select, Tag, Upload,Spin} from 'antd';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {UploadOutlined} from '@ant-design/icons';
import {IoAddOutline} from "react-icons/io5";
import {FaFileLines} from "react-icons/fa6";
import {AiOutlineDelete} from "react-icons/ai";
import {UniversitySelect} from "./UniversitySelect"
import {DepartmentSelect} from "@/components/panel/profile/DepartmentSelect";
import {MajorSelect} from "./MajorSelect";
import {DegreeSelect} from "./DegreeSelect";
import { useGetAllSkills } from '@/hooks/skill/useGetAllSkills';
import {Skill} from "@/types/types";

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
    const condition = false
    const {control, handleSubmit, setValue, watch, resetField} = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            skills: []
        }
    });

    const selectedUniversity = watch("university");
    useEffect(() => {
        resetField('department');
    }, [selectedUniversity, resetField]);

    const skills = watch('skills') ?? [];

    const {
        data: skillsData,
        isLoading: isSkillsLoading,
        isFetchingNextPage: isSkillsFetchingNext,
        fetchNextPage: fetchMoreSkills,
        hasNextPage: hasMoreSkills,
    } = useGetAllSkills(50);
    const allSkills = (skillsData?.pages.flat() ?? []) as Skill[];
    const availableSkills = allSkills.filter(
        (s) => !skills.includes(String(s.skillId))
    );
    const handleAddSkill = (skillId: string) => {
        if (skillId && skills.length < 4) setValue('skills', [...skills, skillId]);
    };


    const handleRemoveSkill = (id: string) =>
        setValue('skills', skills.filter((s) => s !== id));

    const onSkillPopupScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
        const t = e.currentTarget;
        if (
            t.scrollTop + t.clientHeight >= t.scrollHeight - 50 &&
            hasMoreSkills &&
            !isSkillsFetchingNext
        ) {
            fetchMoreSkills();
        }
    };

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
                            <IoAddOutline/>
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
                                <DegreeSelect
                                    {...field}
                                    allowClear
                                    size="large"
                                    variant="filled"
                                    placeholder="Degree"
                                />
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
                                <UniversitySelect {...field}
                                                  size="large"
                                                  variant="filled" placeholder="University"
                                                  allowClear/>
                            </Form.Item>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Controller
                        name="department"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item validateStatus={error && "error"} help={error?.message}>
                                <DepartmentSelect
                                    {...field}
                                    universityId={selectedUniversity}
                                    allowClear
                                    size="large"
                                    variant="filled"
                                    placeholder="Department"
                                />
                            </Form.Item>
                        )}
                    />
                    <Controller
                        name="major"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item validateStatus={error && "error"} help={error?.message}>
                                <MajorSelect
                                    {...field}
                                    allowClear
                                    variant="filled"
                                    size="large"
                                    placeholder="Major"
                                />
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
                <div>
                    {condition ? (
                        <div className="md:w-1/2 w-full border border-brandGray-lighter rounded py-2 px-3">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-5">
                                    <div>
                                        <div className="bg-[#F5F9FC] rounded p-2 text-brandBlue-darkest text-xl">
                                            <FaFileLines/>
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-[1.1rem]">
                                            Cv.pdf
                                        </span>
                                    </div>
                                </div>
                                <button className="text-brandGray-light text-xl hover:text-brandRed">
                                    <AiOutlineDelete/>
                                </button>
                            </div>
                        </div>
                    ) : (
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
                            <span className="mt-1 text-brandGray">DOC, DOCX, PDF (2MB)</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="mb-6">
                <div className="flex gap-3">
                    <h3 className="text-lg text-brandBlack mb-4">Skills & Interests</h3>
                    <span className="mt-1 text-brandGray">(Min:2,Max:4)</span>
                </div>

                <div className="w-full md:w-1/2">
                    <Controller
                        name="skills"
                        control={control}
                        render={({ fieldState: { error } }) => (
                            <Form.Item validateStatus={error ? 'error' : ''} help={error?.message}>
                                <div className="flex flex-col gap-2">
                                    {/* single‑value “+ Add skill” dropdown */}
                                    <Select
                                        value={null}
                                        placeholder="+ Add skill"
                                        size="large"
                                        variant="filled"
                                        optionFilterProp="children"
                                        onChange={handleAddSkill}
                                        onPopupScroll={onSkillPopupScroll}
                                        notFoundContent={isSkillsLoading ? <Spin size="small" /> : null}
                                        loading={isSkillsFetchingNext}
                                        className="w-48"
                                        dropdownStyle={{ padding: 8 }}
                                        options={availableSkills.map((s) => ({
                                            label: s.name,
                                            value: String(s.skillId),
                                        }))}
                                    />

                                    {/* chosen skills as blue pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map((id) => {
                                            const skill = allSkills.find(
                                                (s) => String(s.skillId) === id
                                            );
                                            return (
                                                <Tag
                                                    key={id}
                                                    closable
                                                    onClose={() => handleRemoveSkill(id)}
                                                    className="!px-4 !py-2 !rounded-full !bg-white !border-brandBlue-darkest !text-brandBlue-darkest"
                                                >
                                                    {skill?.name ?? id}
                                                </Tag>
                                            );
                                        })}
                                    </div>
                                </div>
                            </Form.Item>
                        )}
                    />
                </div>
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


