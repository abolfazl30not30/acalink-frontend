/* -----------------------------------------------------------
   src/components/contact/ContactForm.tsx
   ----------------------------------------------------------- */
"use client";

import React from "react";
import {Button, Form, Input, Upload} from "antd";
import {Controller, useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import {FiUpload} from "react-icons/fi";
import UploadFilePreview from "@/components/common/UploadFilePreview"
import {useSubmitContact} from "@/hooks/contact/useSubmitContact";
import {toastError, toastSuccess} from "@/lib/toast";

const schema = yup.object().shape({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    subject: yup.string().required("Subject is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    message: yup.string().required("Message is required"),
    attachment: yup
        .mixed<File[]>()
        .test("fileSize", "File must be smaller than 2 MB", (value) =>
            value?.[0] ? value[0].size <= 2_000_000 : true
        )
        .test("fileType", "Unsupported format", (value) =>
            value?.[0]
                ? ["application/pdf", "image/jpeg", "image/png"].includes(value[0].type)
                : true
        )
        .optional(),
});

type FormValues = yup.InferType<typeof schema>;

const ContactForm: React.FC = () => {
    const {
        control,
        handleSubmit,
        setValue,
        reset,
        formState: {errors},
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

    /* mutation hook */
    const submit = useSubmitContact();

    const onSubmit = (vals: FormValues) => {
        const fd = new FormData();
        fd.append("FirstName", vals.firstName);
        fd.append("LastName", vals.lastName);
        fd.append("Subject", vals.subject);
        fd.append("Email", vals.email);
        fd.append("Message", vals.message);
        if (vals.attachment?.[0]) fd.append("File", vals.attachment[0]);

        submit.mutate(fd, {
            onSuccess: () => {
                toastSuccess("Message sent – thank you!");
                reset();
            },
            onError: (err) => toastError(err.message || "Could not submit"),
        });
    };

    return (
        <div className="max-w-2xl mx-auto md:p-6 bg-white rounded-lg shadow-sm">
            <div className="mb-8 text-left">
                <h2 className="text-2xl text-brandBlue-darkest font-semibold mb-4">
                    Together, we’re building a stronger academic community
                </h2>
                <p className="text-brandGray text-lg">
                    We’d love to hear from you! Whether you have questions, feedback or
                    suggestions, please leave us a message using the form.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
                {/* Names */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(["firstName", "lastName"] as const).map((field) => (
                        <Controller
                            key={field}
                            name={field}
                            control={control}
                            render={({field: f}) => (
                                <Form.Item
                                    validateStatus={errors[field] ? "error" : ""}
                                    help={errors[field]?.message}
                                >
                                    <Input
                                        {...f}
                                        size="large"
                                        variant="filled"
                                        placeholder={
                                            field === "firstName" ? "First Name" : "Last Name"
                                        }
                                        className="bg-gray-50"
                                    />
                                </Form.Item>
                            )}
                        />
                    ))}
                </div>

                {/* Subject */}
                <Controller
                    name="subject"
                    control={control}
                    render={({field}) => (
                        <Form.Item
                            validateStatus={errors.subject ? "error" : ""}
                            help={errors.subject?.message}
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

                {/* Email */}
                <Controller
                    name="email"
                    control={control}
                    render={({field}) => (
                        <Form.Item
                            validateStatus={errors.email ? "error" : ""}
                            help={errors.email?.message}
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

                {/* Message */}
                <Controller
                    name="message"
                    control={control}
                    render={({field}) => (
                        <Form.Item
                            validateStatus={errors.message ? "error" : ""}
                            help={errors.message?.message}
                        >
                            <Input.TextArea
                                {...field}
                                rows={4}
                                variant="filled"
                                placeholder="Your message"
                                style={{resize: "none"}}
                            />
                        </Form.Item>
                    )}
                />

                {/* Attachment */}
                <Controller
                    name="attachment"
                    control={control}
                    render={({field}) => {
                        const hasFile = !!field.value?.[0];
                        return (
                            <Form.Item
                                validateStatus={errors.attachment ? "error" : ""}
                                help={errors.attachment?.message}
                                className="flex flex-col gap-3"
                            >
                                {hasFile ? (
                                    <div className='w-full md:w-2/3'>
                                        <UploadFilePreview
                                            name={field.value![0].name}
                                            onRemove={() => setValue("attachment", undefined)}
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <div className='flex items-center gap-3'>
                                            <Upload
                                                beforeUpload={(file) => {
                                                    setValue("attachment", [file], {shouldValidate: true});
                                                    return false;
                                                }}
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                showUploadList={false}
                                                maxCount={1}
                                            >
                                                <Button
                                                    icon={<FiUpload className="text-lg"/>}
                                                    className="!text-brandBlue-darkest !border-brandBlue-darkest
                                               hover:!bg-brandBlue-darkest hover:!text-white"
                                                >
                                                    Upload
                                                </Button>
                                            </Upload>
                                            <span className="text-sm text-brandGray">PDF, JPG, JPEG, PNG (max&nbsp;2&nbsp;MB)</span>
                                        </div>
                                    </>
                                )}
                            </Form.Item>
                        );
                    }}
                />

                {/* Submit */}
                <div className="flex justify-center">
                    <Button
                        htmlType="submit"
                        loading={submit.isPending}
                        className="!bg-brandBlue-darkest hover:!bg-brandBlue !text-white !px-10"
                        size="large"
                    >
                        Submit
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
