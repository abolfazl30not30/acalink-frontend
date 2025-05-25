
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
import { FaUniversity } from "react-icons/fa";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAllUniversities } from "@/hooks";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";
import type { University } from "@/types/types";

const UniversityDropdownDrawer: React.FC<{ pageSize?: number }> = ({
                                                                       pageSize = 15,
                                                                   }) => {
    /* ─── URL param as ONE string "1,5,8" ───────────────────────── */
    const [univParam, setUnivParam] = useQueryState<string>("UniversityIds");

    /* ─── local multi-select state (string[]) ───────────────────── */
    const [selected, setSelected] = useState<string[]>(
        univParam ? univParam.split(",").filter(Boolean) : []
    );

    /* URL ➜ local (browser back/forward) */
    useEffect(() => {
        setSelected(univParam ? univParam.split(",").filter(Boolean) : []);
    }, [univParam]);

    /* local ➜ URL (runs AFTER render, avoids Router-during-render) */
    useEffect(() => {
        setUnivParam(selected.length ? selected.join(",") : null);
    }, [selected, setUnivParam]);

    /* ─── responsive drawer / popover ───────────────────────────── */
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth <= 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    /* ─── fetch universities with search + infinite scroll ─────── */
    const [input, setInput] = useState("");
    const debounced = useDebounce(input, 300);

    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllUniversities(pageSize, debounced);

    const universities = (data?.pages.flat() ?? []) as University[];

    const listRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = listRef.current;
        if (!el) return;
        const onScroll = () => {
            if (
                el.scrollTop + el.clientHeight >= el.scrollHeight - 60 &&
                hasNextPage &&
                !isFetchingNextPage
            ) {
                fetchNextPage();
            }
        };
        el.addEventListener("scroll", onScroll);
        return () => el.removeEventListener("scroll", onScroll);
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    /* ─── handlers ─────────────────────────────────────────────── */
    const toggle = (id: string) =>
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    const clear = () => setSelected([]);

    const close = () => setOpen(false);

    /* ─── dropdown body ────────────────────────────────────────── */
    const menu = (
        <div className="pt-2 min-w-60">
            <Input
                size="small"
                prefix={<FaUniversity />}
                placeholder="Search university..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="mb-2"
            />

            <div
                ref={listRef}
                className="h-52 overflow-y-auto pr-2 space-y-2 custom-scrollbar"
            >
                {universities.map((u) => (
                    <label key={u.universityId} className="flex items-center space-x-2">
                        <Checkbox
                            checked={selected.includes(String(u.universityId))}
                            onChange={() => toggle(String(u.universityId))}
                        />
                        <span>{u.name}</span>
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

    /* ─── trigger button ───────────────────────────────────────── */
    const Trigger = (
        <Button className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
            University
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
};

export default UniversityDropdownDrawer;
