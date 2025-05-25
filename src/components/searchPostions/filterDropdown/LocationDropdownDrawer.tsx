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
import { MdLocationOn } from "react-icons/md";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAllCountries } from "@/hooks/country/useGetAllCountries";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";

interface Props {
    pageSize?: number;
}

export default function LocationDropdownDrawer({ pageSize = 10 }: Props) {
    /* ─── URL param (comma-list) ────────────────────────────── */
    const [countriesParam, setCountriesParam] =
        useQueryState<string>("CountryIds");                 // <-- still comma list

    /* ─── local selected IDs ───────────────────────────────── */
    const [selected, setSelected] = useState<string[]>([]);

    /* URL ➜ local sync */
    useEffect(() => {
        setSelected(countriesParam ? countriesParam.split(",").filter(Boolean) : []);
    }, [countriesParam]);

    /* ✨ local ➜ URL sync (runs *after* render) */
    useEffect(() => {
        setCountriesParam(selected.length ? selected.join(",") : null);
    }, [selected, setCountriesParam]);

    /* ─── responsive trigger ───────────────────────────────── */
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth <= 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    /* ─── data + search ────────────────────────────────────── */
    const [input, setInput] = useState("");
    const debounced = useDebounce(input, 400);
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllCountries(pageSize, debounced);

    const countries = data?.pages.flat() ?? [];

    /* infinite scroll inside list */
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

    /* ─── handlers ─────────────────────────────────────────── */
    const toggle = (id: string) =>
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    const clear = () => setSelected([]);

    const close = () => setOpen(false);

    /* ─── dropdown body ────────────────────────────────────── */
    const menu = (
        <div className="pt-2 min-w-52">
            <Input
                size="small"
                prefix={<MdLocationOn />}
                placeholder="Search country..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="mb-2"
            />

            <div
                ref={listRef}
                className="h-48 overflow-y-auto pr-2 space-y-2 custom-scrollbar"
            >
                {countries.map((c) => (
                    <label key={c.countryId} className="flex items-center space-x-2">
                        <Checkbox
                            checked={selected.includes(String(c.countryId))}
                            onChange={() => toggle(String(c.countryId))}
                        />
                        <span>{c.name}</span>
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

    /* ─── trigger ──────────────────────────────────────────── */
    const Trigger = (
        <Button className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
            Location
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
