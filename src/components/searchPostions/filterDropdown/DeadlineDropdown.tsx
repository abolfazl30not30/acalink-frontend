
"use client";
import React, { useEffect, useState } from "react";
import {
    Badge,
    Button,
    Drawer,
    Dropdown,
    Radio,
    type MenuProps,
} from "antd";
import { IoMdArrowDropdown } from "react-icons/io";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";



const ITEMS = [
    { key: "1", months: 1, label: "In 1 month" },
    { key: "2", months: 3, label: "In 3 months" },
    { key: "3", months: 6, label: "In 6 months" },
] as const;

type ItemKey = (typeof ITEMS)[number]["key"];

/* helpers */
const plusMonths = (m: number) => {
    const d = new Date();
    d.setMonth(d.getMonth() + m);
    return d.toISOString();
};
const keyToDate = (k: ItemKey) => plusMonths(ITEMS.find((i) => i.key === k)!.months);
const dateToKey = (iso?: string | null): ItemKey | undefined => {
    if (!iso) return undefined;
    const diffM =
        (new Date(iso).getFullYear() - new Date().getFullYear()) * 12 +
        new Date(iso).getMonth() -
        new Date().getMonth();
    if (diffM <= 1) return "1";
    if (diffM <= 3) return "2";
    if (diffM <= 6) return "3";
    return undefined;
};



const DeadlineDropdownDrawer: React.FC = () => {
    /* URL param sync */
    const [queryDate, setQueryDate] = useQueryState<string>("EndDateTime");

    const [selectedKey, setSelectedKey] = useState<ItemKey | undefined>(
        dateToKey(queryDate)
    );

    /* back / forward sync  */
    useEffect(() => setSelectedKey(dateToKey(queryDate)), [queryDate]);

    /* responsive */
    const [isMobile, setIsMobile] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth <= 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    /* handlers */
    const applyKey = (k: ItemKey | undefined) => {
        setSelectedKey(k);
        k ? setQueryDate(keyToDate(k)) : setQueryDate(null);
        if (isMobile) setOpen(false);
    };

    const clear = () => applyKey(undefined);

    /* UI */
    const selected = ITEMS.find((i) => i.key === selectedKey);
    const label = selected ? selected.label : "Deadline";
    const badge = selected ? 1 : 0;

    const radioList = (
        <div className="pt-2 flex flex-col gap-2">
            <Radio.Group
                value={selectedKey}
                onChange={(e) => applyKey(e.target.value as ItemKey)}
                className="flex flex-col gap-2"
            >
                {ITEMS.map((i) => (
                    <Radio key={i.key} value={i.key} className="!mr-0">
                        {i.label}
                    </Radio>
                ))}
            </Radio.Group>
            <Button type="link" className="self-start px-0" onClick={clear} disabled={!selectedKey}>
                Clear
            </Button>
        </div>
    );

    const menu: MenuProps["items"] = [
        ...ITEMS.map((i) => ({
            key: i.key,
            label: i.label,
            onClick: () => applyKey(i.key),
        })),
        { type: "divider" },
        {
            key: "clear",
            label: "Clear",
            danger: true,
            disabled: !selectedKey,
            onClick: clear,
        },
    ];

    /* trigger */
    const Trigger = (
        <Button className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
            {label}
            <Badge count={badge} style={{ backgroundColor: "#56A6C9" }} />
            <IoMdArrowDropdown />
        </Button>
    );

    return isMobile ? (
        <>
            <span onClick={() => setOpen(true)}>{Trigger}</span>
            <Drawer
                placement="bottom"
                open={open}
                height="50%"
                onClose={() => setOpen(false)}
                closable
                className="!rounded-t-3xl p-4"
            >
                {radioList}
            </Drawer>
        </>
    ) : (
        <Dropdown menu={{ items: menu }}>
            {Trigger}
        </Dropdown>
    );
};

export default DeadlineDropdownDrawer;
