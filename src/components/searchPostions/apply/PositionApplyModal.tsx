/* ------------------------------------------------------------------
   components/PositionApplyModal.tsx
   ------------------------------------------------------------------ */
"use client";

import React, { useEffect, useState } from "react";
import {
    Modal,
    Button,
    Progress,
    Divider,
    Steps,
    Upload,
    Form,
    Select,
} from "antd";
import {
    UploadOutlined,
    CheckCircleFilled,
    DeleteOutlined,
} from "@ant-design/icons";
import { useForm, Controller, FormProvider, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaFileLines } from "react-icons/fa6";
import { AiOutlineDelete } from "react-icons/ai";
import ProfileStep from "@/components/searchPostions/apply/ProfileStep";
import {
    useGetPositionApplyDocumentTypes,
    useApplyPosition,
} from "@/hooks/positionApply/positionApply";
import { useGetProfile } from "@/hooks/profile/useGetProfile";
import {toastError} from "@/lib/toast";
import {ObjectSchema} from "yup";


type CvSource = { fromProfile: boolean; file?: File | null };
type ExtraDoc = { typeId?: number; file?: File | null  };

export interface ApplyFormValues {
    cv: CvSource;
    documents: ExtraDoc[];
}
type StepItem = {
    title: string;
    schema?: ObjectSchema<any>
};

const cvSchema = yup.object({
    cv: yup
        .object({
            fromProfile: yup.boolean().required(),
            file: yup.mixed<File>().nullable().when("fromProfile", {
                is: false,
                then: (s) => s.required("CV file is required"),
                otherwise: (s) => s.nullable(),
            }),
        })
        .required(),
});

const docSchema = yup.object({
    documents: yup
        .array(
            yup.object({
                typeId: yup.number().optional(),
                file: yup.mixed<File>().nullable()
            }),
        ).required()
});

const fullSchema = cvSchema.concat(docSchema);

const steps : StepItem[] = [
    { title: "Info" },
    { title: "CV", schema: cvSchema },
    { title: "Documents", schema: docSchema },
    { title: "Review" },
] as const;

interface PositionApplyModalProps {
    open: boolean;
    onClose: () => void;
    positionId: string | number;
}

const PositionApplyModal: React.FC<PositionApplyModalProps> = ({
                                                                   open,
                                                                   onClose,
                                                                   positionId,
                                                               }) => {

    const [current, setCurrent] = useState(0);
    const [submitted, setSubmitted] = useState(false);


    const { data: profile } = useGetProfile();


    const { data: docTypes = [] ,isLoading:dTLoading } = useGetPositionApplyDocumentTypes();


    const methods = useForm<ApplyFormValues>({
        resolver: yupResolver<ApplyFormValues>(fullSchema),
        defaultValues: {
            cv: { fromProfile: !!profile?.cv, file: null },
            documents: [],
        },
    });

    const {
        control,
        watch,
        setValue,
        trigger,
        resetField,
        reset,
    } = methods;

    /* hydrate CV from profile once profile arrives */
    useEffect(() => {
        resetField("cv", {
            defaultValue: { fromProfile: !!profile?.cv, file: null },
        });
    }, [profile, resetField]);

    /* mutation – apply */
    const applyMutation = useApplyPosition();

    const onApply = async (vals: ApplyFormValues) => {
        try {
            const fd = new FormData();
            fd.append("PositionId", String(positionId));

            /* CV */
            if (!(vals.cv.fromProfile && profile?.cv)) {
                fd.append("CV", vals.cv.file as File);
            }else {
                fd.append("CV", "");
            }

            vals.documents.forEach((d) => {
                if (d.file) fd.append("AdditionalDocuments", d.file);
                if (d.typeId !== undefined)
                    fd.append("AdditionalDocumentTypes", String(d.typeId));
            });

            await applyMutation.mutateAsync({ formData: fd });
            setSubmitted(true);
        } catch (err: any) {
            toastError(err.message || "Could not apply, try again.");
        }
    };

    const submit = methods.handleSubmit(onApply);

    const pct = current === steps.length ? 100 : ((current + 1) / (steps.length + 1)) * 100;

    const validateCurrentStep = async () => {
        const schema = steps[current].schema;
        if (!schema) return true;

        try {
            await schema.validate(methods.getValues(), { abortEarly: false });
            return true;
        } catch {
            return false;
        }
    };


    const next = async () => {
        const fieldsOk = await trigger(undefined, { shouldFocus: true });
        const schemaOk = await validateCurrentStep();
        if (fieldsOk && schemaOk) setCurrent((c) => c + 1);
    };

    const back = () => setCurrent((c) => c - 1);

    /* ───────── Step 2 : CV ───────── */
    const cv = watch("cv");
    const StepTwo = () => (
        <div className="space-y-4">
            <Button
                block
                className={cv.fromProfile ? "!bg-blue-50 !border-1 !border-brandBlue-darkest !text-brandBlue-darkest" : ""}
                type={cv.fromProfile ? "primary" : "default"}
                size="large"
                onClick={() => setValue("cv", { fromProfile: !cv.fromProfile, file: null })}
            >
                CV from your profile
            </Button>

            <Divider plain>OR</Divider>

            {cv.file ? (
                <CVPreview
                    name={cv.file.name}
                    onRemove={() => setValue("cv", { ...cv, file: null })}
                />
            ) : (
                <Upload
                    beforeUpload={(file) => {
                        setValue("cv", { fromProfile: false, file });
                        return false;
                    }}
                    maxCount={1}
                    disabled={cv.fromProfile}
                    accept=".doc,.docx,.pdf"
                    className="!block !w-full"

                >
                    <Button block className="!py-5" icon={<UploadOutlined />}>
                        Upload CV
                    </Button>
                </Upload>
            )}
            <p className="text-xs text-center text-brandGray">DOC, DOCX, PDF (≤ 2 MB)</p>
        </div>
    );

    /* ───────── Step 3 : additional docs ───────── */
    const { fields, append, remove } = useFieldArray({ control, name: "documents" });
    const StepThree = () => (
        <div className="space-y-6">
            {fields.map((f, idx) => (
                <div key={f.id} className="space-y-2 rounded bg-[#F5F9FC] p-4">
                    <Controller
                        name={`documents.${idx}.typeId`}
                        control={control}
                        render={({ field, fieldState }) => (
                            <Form.Item
                                validateStatus={fieldState.error ? "error" : ""}
                                help={fieldState.error?.message}
                            >
                                <Select
                                    {...field}
                                    loading={dTLoading}
                                    placeholder="Document type"
                                    options={docTypes.map((t) => ({
                                        value: t.positionApplyDocumentTypeId,
                                        label: t.name,
                                    }))}
                                    className="!w-full"
                                    size="large"
                                />
                            </Form.Item>
                        )}
                    />

                    <Controller
                        name={`documents.${idx}.file`}
                        control={control}
                        render={({ field: { value, onChange } }) =>
                            value ? (
                                <CVPreview name={value.name} onRemove={() => onChange(null)} />
                            ) : (
                                <Upload
                                    beforeUpload={(file) => {
                                        onChange(file);
                                        return false;
                                    }}
                                    accept=".doc,.docx,.pdf,.jpg,.jpeg,.png"
                                    maxCount={1}
                                >
                                    <Button block icon={<UploadOutlined />}>
                                        Upload
                                    </Button>
                                </Upload>
                            )
                        }
                    />

                    <p className="text-xs text-brandGray">
                        DOC, DOCX, PDF, JPG, JPEG, PNG (≤ 2 MB)
                    </p>

                    <Button
                        type="link"
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={() => remove(idx)}
                    >
                        Delete
                    </Button>
                </div>
            ))}

            <Button type="link" onClick={() => append({ typeId: undefined, file: null })}>
                + Add document
            </Button>
        </div>
    );

    /* ───────── Step 4 : Review ───────── */
    const docsVal = watch("documents");
    const StepFour = () => (
        <div className="space-y-6">
            {/* Profile info from server */}
            {profile && (
                <SummaryCard title="Contact info" onEdit={() => setCurrent(0)}>
                    <p>
                        {profile.name} {profile.family} ({profile.gender === 0 ? "male" : "female"})
                    </p>
                    <p>
                        {profile.universityDegreeName} in {profile.universityMajorName}
                    </p>
                    <p>
                        at {profile.universityName}, {profile.universityDepartmentName}
                    </p>
                    <p>{profile.countryName}</p>
                </SummaryCard>
            )}

            <SummaryCard title="CV" onEdit={() => setCurrent(1)}>
                <p>
                    {cv.fromProfile
                        ? profile?.cv
                            ? "Using profile CV"
                            : "—"
                        : cv.file?.name}
                </p>
            </SummaryCard>

            {docsVal.length > 0 && (
                <SummaryCard title="Additional documents" onEdit={() => setCurrent(2)}>
                    {docsVal.map(
                        (d, i) =>
                            d.file && (
                                <p key={i}>
                                    {docTypes.find((t) => t.positionApplyDocumentTypeId === d.typeId)
                                        ?.name ?? d.typeId}
                                    : {d.file.name}
                                </p>
                            ),
                    )}
                </SummaryCard>
            )}
        </div>
    );

    /* ───────── success screen ───────── */
    const Success = () => (
        <div className="flex flex-col items-center gap-6 py-10">
            <CheckCircleFilled className="!text-5xl !text-green-500" />
            <h3 className="text-xl font-medium text-center">
                Your application has been submitted!
            </h3>
            <p className="text-brandGray -mt-3 mb-2 text-center">
                You will get an email confirmation.
            </p>
            <Button
                type="primary"
                size="large"
                onClick={() => {
                    onClose();
                    setSubmitted(false);
                    setCurrent(0);
                    reset();
                }}
            >
                Ok
            </Button>
        </div>
    );

    /* body switch */
    const renderBody = () => {
        if (submitted) return <Success />;

        switch (current) {
            case 0:
                return <ProfileStep onDone={() => setCurrent(1)} />;
            case 1:
                return <StepTwo />;
            case 2:
                return <StepThree />;
            case 3:
                return <StepFour />;
            default:
                return null;
        }
    };

    /* ------------------------------------------------------------------ */
    /*  Render modal                                                      */
    /* ------------------------------------------------------------------ */
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closable={false}
            classNames={{ body: "!p-0" }}
        >
            <FormProvider {...methods}>
                {!submitted && (
                    <div className="px-10 py-6 flex flex-col gap-4">
                        <h3 className="text-center text-lg font-semibold">
                            {["Please review your info", "Your CV", "Additional documents (optional)", "Please review your application"][current]}
                        </h3>

                        <div className="flex items-center gap-3">
                            <Progress
                                percent={pct}
                                showInfo={false}
                                strokeColor="#0091D5"
                                className="flex-1 [&>.ant-progress-outer]:!w-full"
                            />
                            <span className="text-brandBlue font-medium">{pct}%</span>
                        </div>

                        <Steps current={current} size="small" items={steps} />
                    </div>
                )}

                <div className={submitted ? "" : "px-10 py-4"}>{renderBody()}</div>

                {!submitted && (
                    <div className="px-10 py-6 flex justify-between">
                        <Button size="large" disabled={current === 0} onClick={back}>
                            Back
                        </Button>

                        {current === 0 ? null : current < steps.length - 1 && (
                            <Button size="large" type="primary" onClick={next}>
                                Next
                            </Button>
                        )}

                        {current === steps.length - 1 && (
                            <Button
                                size="large"
                                type="primary"
                                loading={applyMutation.isPending}
                                onClick={submit}
                            >
                                Submit application
                            </Button>
                        )}
                    </div>
                )}
            </FormProvider>
        </Modal>
    );
};

export default PositionApplyModal;

/* ------------------------------------------------------------------ */
/*  utilities                                                          */
/* ------------------------------------------------------------------ */
const CVPreview: React.FC<{ name: string; url?: string; onRemove: () => void }> = ({
                                                                                       name,
                                                                                       url,
                                                                                       onRemove,
                                                                                   }) => (
    <div className="bg-white w-full border rounded py-2 px-3 flex justify-between items-center">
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

const SummaryCard: React.FC<{
    title: string;
    children: React.ReactNode;
    onEdit: () => void;
}> = ({ title, children, onEdit }) => (
    <div className="relative rounded bg-[#F5F9FC] p-4">
        <h4 className="font-medium mb-2">{title}</h4>
        <Button type="link" className="!absolute right-4 top-4" onClick={onEdit}>
            Edit
        </Button>
        {children}
    </div>
);
