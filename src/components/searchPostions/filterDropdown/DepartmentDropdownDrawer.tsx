/* eslint-disable */
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    Badge,
    Button,
    Checkbox,
    Divider,
    Drawer,
    Popover,
    Spin,
    Input,
} from "antd";
import { IoMdArrowDropdown } from "react-icons/io";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAllDepartments } from "@/hooks/university/useGetAllDepartments";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";
import type { Department } from "@/types/types";

interface Props {
    pageSize?: number;
}

export default function DepartmentDropdownDrawer({ pageSize = 10 }: Props) {
    /* URL param --------------------------------------------------- */
    const [deptParam, setDeptParam] =
        useQueryState<string>("UniversityDepartmentIds");

    /* local selection --------------------------------------------- */
    const [selected, setSelected] = useState<string[]>([]);

    /* sync URL ➜ local */
    useEffect(() => {
        setSelected(deptParam ? deptParam.split(",").filter(Boolean) : []);
    }, [deptParam]);

    /* local ➜ URL  (run *after* render, avoids the error) */
    useEffect(() => {
        setDeptParam(selected.length ? selected.join(",") : null);
    }, [selected, setDeptParam]);

    /* responsive trigger ------------------------------------------ */
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth <= 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    /* data + search ------------------------------------------------ */
    const [input, setInput] = useState("");
    const search = useDebounce(input, 400);
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllDepartments(pageSize, search);

    const departments = (data?.pages.flat() ?? []) as Department[];

    /* infinite-scroll sentinel ------------------------------------ */
    const listRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = listRef.current;
        if (!el) return;
        const onScroll = () => {
            if (
                el.scrollTop + el.clientHeight >= el.scrollHeight - 60 &&
                hasNextPage &&
                !isFetchingNextPage
            )
                fetchNextPage();
        };
        el.addEventListener("scroll", onScroll);
        return () => el.removeEventListener("scroll", onScroll);
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    /* handlers ----------------------------------------------------- */
    const toggle = (id: string) =>
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    const clear  = () => setSelected([]);

    const close  = () => setOpen(false);

    /* dropdown body ------------------------------------------------ */
    const menu = (
        <div className="pt-2 min-w-60">
            <Input
                size="small"
                placeholder="Search department..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="mb-2"
            />

            <div
                ref={listRef}
                className="mt-2 h-52 overflow-y-auto pr-2 space-y-2 custom-scrollbar"
            >
                {departments.map((d) => (
                    <label
                        key={d.universityDepartmentId}
                        className="flex items-center space-x-2"
                    >
                        <Checkbox
                            checked={selected.includes(String(d.universityDepartmentId))}
                            onChange={() => toggle(String(d.universityDepartmentId))}
                        />
                        <span>
              {d.universityName} – {d.name}
            </span>
                    </label>
                ))}

                {(isLoading || isFetchingNextPage) && (
                    <div className="flex justify-center py-2">
                        <Spin size="small" />
                    </div>
                )}
            </div>

            <Divider className="!my-3" />
            <div className="flex gap-2">
                <Button onClick={clear}>Remove</Button>
                <Button type="primary" onClick={close}>
                    Done
                </Button>
            </div>
        </div>
    );

    /* trigger ------------------------------------------------------ */
    const Trigger = (
        <Button className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
            Department
            <Badge count={selected.length} style={{ backgroundColor: "#56A6C9" }} />
            <IoMdArrowDropdown />
        </Button>
    );

    return isMobile ? (
        <>
            <span onClick={() => setOpen(true)}>{Trigger}</span>
            <Drawer
                placement="bottom"
                open={open}
                height="60%"
                onClose={close}
                closable
                className="p-4 !rounded-t-3xl"
            >
                {menu}
            </Drawer>
        </>
    ) : (
        <Popover content={menu} trigger={["click"]} placement="bottomLeft">
            {Trigger}
        </Popover>
    );
}
