"use client";

import React from "react";
import Link from "next/link";
import { Dropdown, Avatar, Skeleton } from "antd";
import type { MenuProps } from "antd";
import {
    FaUser,
    FaRegBookmark,
    FaHistory,
    FaRegSun,
    FaSignOutAlt,
} from "react-icons/fa";
import { IoArrowForwardOutline } from "react-icons/io5";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { MdWorkOutline } from "react-icons/md";
import { IoMdPerson } from "react-icons/io";
import { signOut } from "next-auth/react";

import { useGetProfile } from "@/hooks/profile/useGetProfile"; // ← هوک دادهٔ پروفایل

const ProfileDropdown = () => {
    /* بارگذاری پروفایل */
    const { data: profile, isLoading } = useGetProfile();

    /* نام نمایشی: اگر name و family وجود داشته باشد، تلفیق؛ وگرنه ایمیل */
    const displayName =
        profile && profile.name && profile.family
            ? `${profile.name} ${profile.family}`
            : profile?.email ?? "…";

    /* آواتار: اگر آدرس داشت همان را، در غیراین‌صورت آواتار ساده با حرف اول */
    const avatarContent =
        profile?.avatar ? (
            <Avatar size="small" src={profile.avatar} />
        ) : (
            <Avatar size="small" className="bg-brandBlue">
                {displayName.charAt(0).toUpperCase()}
            </Avatar>
        );

    const logout = async () => {
        signOut({ callbackUrl: "/" });
        await fetch(`${process.env.NEXT_PUBLIC_BACKEND}/api/Auth/Logout`, {
            method: "POST",
        });
    };

    const items: MenuProps["items"] = [
        {
            key: "1",
            label: isLoading ? (
                <Skeleton active title={false} paragraph={{ rows: 1, width: "80%" }} />
            ) : (
                <Link
                    href="/panel/profile"
                    className="flex items-center gap-2 text-gray-700"
                >
                    {avatarContent}
                    {displayName}
                </Link>
            ),
        },
        {
            key: "2",
            label: (
                <Link
                    href="/panel/profile"
                    className="flex items-center gap-2 !text-brandDarkGray"
                >
                    <FaUser />
                    Profile
                </Link>
            ),
        },
        {
            key: "3",
            label: (
                <Link href="/" className="flex items-center gap-2 !text-brandDarkGray">
                    <MdWorkOutline />
                    Recommended positions
                </Link>
            ),
        },
        {
            key: "4",
            label: (
                <Link href="/" className="flex items-center gap-2 !text-brandDarkGray">
                    <FaRegBookmark />
                    Saved positions
                </Link>
            ),
        },
        {
            key: "5",
            label: (
                <Link
                    href="/panel/applications-history"
                    className="flex items-center gap-2 !text-brandDarkGray"
                >
                    <FaHistory />
                    Application history
                </Link>
            ),
        },
        {
            key: "6",
            label: (
                <Link
                    href="/panel/settings"
                    className="flex items-center gap-2 !text-brandDarkGray"
                >
                    <FaRegSun />
                    Settings
                </Link>
            ),
        },
        {
            key: "7",
            label: (
                <Link href="/" className="flex items-center gap-2 !text-brandDarkGray">
                    <IoMdHelpCircleOutline />
                    Help
                </Link>
            ),
        },
        {
            key: "8",
            label: (
                <Link href="/" className="flex items-center gap-2 !text-brandBlue">
                    <IoArrowForwardOutline />
                    Visit AcaLink for professors
                </Link>
            ),
        },
        { type: "divider" },
        {
            key: "9",
            label: (
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 !text-brandDarkGray"
                >
                    <FaSignOutAlt />
                    Sign out
                </button>
            ),
        },
    ];

    return (
        <Dropdown
            menu={{ items }}
            trigger={["click"]}
            overlayClassName="w-64 rounded-lg shadow-lg"
            placement="bottomRight"
            arrow
        >
            <button
                onClick={(e) => e.preventDefault()}
                className="px-2 !h-full text-brandGray text-2xl hover:text-brandBlue hover:bg-[#F4F8FB]"
            >
                <IoMdPerson />
            </button>
        </Dropdown>
    );
};

export default ProfileDropdown;
