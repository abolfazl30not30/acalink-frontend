"use client";
import React from "react";
import {Button, Form, Input, Upload} from "antd";
import {Controller, useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import {FiUpload} from "react-icons/fi";

const schema = yup.object().shape({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    subject: yup.string().required("Subject is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    message: yup.string().required("Message is required"),
    attachment: yup
        .mixed()
        .test("fileSize", "File must be smaller than 2MB", (value) => {
            if (Array.isArray(value) && value.length > 0) {
                return value[0].size <= 2000000;
            }
            return true;
        })
        .test("fileType", "Unsupported file format", (value) => {
            if (Array.isArray(value) && value.length > 0) {
                return ["application/pdf", "image/jpeg", "image/png", "image/jpg"].includes(value[0].type);
            }
            return true;
        }),
});

type FormValues = yup.InferType<typeof schema>;

const ContactForm = () => {
    const {
        control,
        handleSubmit,
        setValue,
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            firstName: "",
            lastName: "",
            subject: "",
            email: "",
            message: "",
            attachment: undefined,
        },
    });

    const onSubmit = (data: FormValues) => console.log(data);

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-sm">
            <div className="mb-8 text-left">
                <h2 className="text-2xl text-brandBlue-darkest font-semibold mb-4">
                    {'Together, we\'re building a stronger academic community'}
                </h2>
                <p className="text-brandGray text-lg">
                    {'We\'d love to hear from you! Whether you have questions, feedback, or suggestions,\n' +
                        '                    please leave us a message using the form.'}
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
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

                <div>
                    <Controller
                        name="subject"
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
                                    placeholder="Subject"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                </div>

                <div>
                    <Controller
                        name="email"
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
                                    placeholder="Email"
                                    className="bg-gray-50"
                                />
                            </Form.Item>
                        )}
                    />
                </div>

                <div>
                    <Controller
                        name="message"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Input.TextArea
                                    {...field}
                                    rows={4}
                                    variant="filled"
                                    placeholder="Your message"
                                    style={{resize: 'none'}}
                                />
                            </Form.Item>
                        )}
                    />
                </div>

                <div className="flex gap-3">
                    <Controller
                        name="attachment"
                        control={control}
                        render={({field, fieldState: {error}}) => (
                            <Form.Item
                                validateStatus={error ? "error" : ""}
                                help={error?.message}
                            >
                                <Upload
                                    {...field}
                                    beforeUpload={(file) => {
                                        setValue("attachment", [file]);
                                        return false;
                                    }}
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    maxCount={1}
                                >
                                    <Button
                                        className="!text-brandBlue !border-brandBlue hover:!border-brandBlueHover"
                                        icon={<FiUpload className="text-lg"/>}
                                    >
                                        Upload
                                    </Button>
                                </Upload>
                            </Form.Item>
                        )}
                    />
                    <span className="mt-1 text-brandGray">PDF, JPG, JPEG, PNG (2MB)</span>
                </div>

                <div className="flex justify-center">
                    <Button
                        htmlType="submit"
                        className="!bg-brandBlue-darkest hover:!bg-brandBlue !text-white !px-10"
                        size="large"
                    >
                        submit
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;