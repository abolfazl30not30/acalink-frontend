
"use client";

import React, { useEffect, useState } from "react";
import { Badge, Button, Checkbox, Divider, Drawer, Popover } from "antd";
import { IoMdArrowDropdown } from "react-icons/io";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";

const MENU = [
    { key: "0", label: "Bachelor’s" },
    { key: "1", label: "Master’s"   },
    { key: "2", label: "Doctorate"  },
    { key: "3", label: "Postdoc"    },
    { key: "4", label: "Other"      },
];

export default function ProgramDropdownDrawer() {
    /* ---------- URL <--> local state sync ---------- */
    const [param, setParam] = useQueryState<string>("Programs");
    const [checked, setChecked] = useState<Record<string, boolean>>({});

    /* initialise or update when URL changes */
    useEffect(() => {
        const map: Record<string, boolean> = {};
        (param ?? "")
            .split(",")
            .filter(Boolean)
            .forEach((k) => (map[k] = true));
        setChecked(map);
    }, [param]);

    const selectedCount = Object.values(checked).filter(Boolean).length;

    /* ---------- mobile vs desktop ---------- */
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth <= 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    /* ---------- handlers ---------- */
    const updateQuery = (map: Record<string, boolean>) => {
        const keys = Object.keys(map).filter((k) => map[k]);
        setParam(keys.length ? keys.join(",") : null);
    };

    const toggle = (key: string) => {
        const next = { ...checked, [key]: !checked[key] };
        setChecked(next);
        updateQuery(next);
    };

    const clear = () => {
        setChecked({});
        setParam(null);
    };

    const close = () => setOpen(false);

    /* ---------- dropdown body ---------- */
    const body = (
        <div className="pt-2 min-w-48">
            {MENU.map((item) => (
                <label key={item.key} className="flex items-center space-x-2 py-1">
                    <Checkbox
                        checked={!!checked[item.key]}
                        onChange={() => toggle(item.key)}
                    />
                    <span>{item.label}</span>
                </label>
            ))}

            <Divider className="!my-3" />
            <div className="flex gap-2">
                <Button onClick={clear}>Remove All</Button>
                <Button type="primary" onClick={close}>
                    Done
                </Button>
            </div>
        </div>
    );

    /* ---------- trigger ---------- */
    const Trigger = (
        <Button className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
            Program
            <Badge count={selectedCount} style={{ backgroundColor: "#56A6C9" }} />
            <IoMdArrowDropdown />
        </Button>
    );

    return isMobile ? (
        <>
            <span onClick={() => setOpen(true)}>{Trigger}</span>
            <Drawer
                placement="bottom"
                open={open}
                height="45%"
                onClose={close}
                closable
                className="p-4 !rounded-t-3xl"
            >
                {body}
            </Drawer>
        </>
    ) : (
        <Popover content={body} trigger={["click"]} placement="bottomLeft">
            {Trigger}
        </Popover>
    );
}
