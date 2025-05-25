"use client";

import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button, Input } from "antd";
import { MdSearch } from "react-icons/md";
import { useRouter, useSearchParams } from "next/navigation";

type FormValues = {
    keyword: string;
};

export default function SearchInputBox() {
    const router = useRouter();
    const params = useSearchParams();
    const textParam = params.get("text") ?? "";

    // Initialize the form with whatever is in ?text=
    const { control, handleSubmit, reset } = useForm<FormValues>({
        defaultValues: { keyword: textParam },
    });

    // Keep the form in sync when ?text= changes (Back/Forward or manual edit)
    useEffect(() => {
        reset({ keyword: textParam });
    }, [textParam, reset]);

    const onSubmit = (data: FormValues) => {
        // navigate, preserving other params if you like
        router.push(`/search-positions?text=${encodeURIComponent(data.keyword)}`);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col sm:flex-row gap-4 md:gap-0 w-full">
            <Controller
                name="keyword"
                control={control}
                render={({ field }) => (
                    <Input
                        {...field}
                        size="large"
                        prefix={<MdSearch className="text-brandGray-placeholder text-[1.4rem]" />}
                        placeholder="Field of study, skill, or keyword"
                        className="!h-[50px] sm:!rounded-r-none !border-none"
                        allowClear
                        onPressEnter={() => handleSubmit(onSubmit)()}
                    />
                )}
            />

            <Button
                htmlType="submit"
                size="large"
                type="primary"
                className="sm:!rounded-l-none sm:!h-[50px]"
            >
                Search
            </Button>
        </form>
    );
}
