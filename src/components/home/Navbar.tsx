"use client"
import React, {useState} from 'react';
import {Button, Drawer} from 'antd';
import {MenuOutlined} from '@ant-design/icons';
import Link from "next/link";
import {AiOutlineHome, AiOutlineSearch} from "react-icons/ai";
import {MdEmail, MdOutlineTextSnippet} from "react-icons/md";
import {usePathname} from 'next/navigation'
import ProfileDropdown from "@/components/panel/navbarDropdown/ProfileDropdown";
import NotificationsDropdown from "@/components/panel/navbarDropdown/NotificationsDropdown";
import { useSession } from "next-auth/react";

const Navbar: React.FC = () => {

    const pathname = usePathname()
    const [drawerOpen, setDrawerOpen] = useState(false);
    const {  status } = useSession();

    const toggleDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };

    return (
        <nav className="flex items-center justify-between bg-white shadow px-5 md:px-20 h-16">
            <div className="logo-brand">
                <Link href="/" className="text-3xl font-semibold text-brandBlue hover:text-brandBlue">
                    AcaLink
                </Link>
            </div>

            <div className="hidden md:flex gap-10">
                <Link
                    href="/"
                    className={`flex gap-2 items-center py-2  ${pathname === '/' ? 'text-brandBlue border-b border-brandBlue' : 'text-brandGray-darkest'}`}>
                    <AiOutlineHome/>
                    <span>Home</span>
                </Link>
                <Link
                    href="/search-positions"
                    className={`flex gap-2 items-center py-2  ${pathname === '/search-positions' ? 'text-brandBlue border-b border-brandBlue' : 'text-brandGray-darkest'}`}>
                    <AiOutlineSearch/>
                    <span>Search positions</span>
                </Link>
                <Link
                    href="/cv-guide"
                    className={`flex gap-2 items-center py-2  ${pathname === '/cv-guide' ? 'text-brandBlue border-b border-brandBlue' : 'text-brandGray-darkest'}`}>
                    <MdOutlineTextSnippet/>
                    <span>CV guide</span>
                </Link>
            </div>

            <div className="h-full">
                {
                    status === "authenticated" ? (
                        <div className="h-full flex items-center space-x-4">
                            <Link
                                className={`flex items-center px-2 !h-full  ${pathname === '/panel/messages' ? 'text-brandBlue bg-[#F4F8FB]' : 'text-brandGray hover:text-brandBlue hover:bg-[#F4F8FB]'}`} href="/panel/messages">
                                <MdEmail className="text-[1.5rem]"/>
                            </Link>
                            <NotificationsDropdown/>
                            <ProfileDropdown/>
                            <div className="md:hidden">
                                <Button
                                    type="text"
                                    icon={<MenuOutlined  style={{fontSize: '18px'}}/>}
                                    onClick={toggleDrawer}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex justify-center items-center space-x-6">
                            <Link href="/sign-in"
                                  className="px-3 py-1 text-[0.9rem] rounded-lg text-white hover:text-white bg-brandBlue-darkest hover:bg-brandBlue-hover ">
                                Sign In / Sign Up
                            </Link>

                            <Link href="/"
                                  className="hidden sm:block px-3 py-1 text-[0.9rem] rounded-lg text-brandBlue-darkest hover:text-white hover:bg-brandBlue-hover">
                                For professors
                            </Link>

                            <div className="md:hidden">
                                <Button
                                    type="text"
                                    icon={<MenuOutlined style={{fontSize: '18px'}}/>}
                                    onClick={toggleDrawer}
                                />
                            </div>
                        </div>
                    )
                }
            </div>

            {/* Drawer for mobile menu */}
            <Drawer
                placement="right"
                onClose={toggleDrawer}
                open={drawerOpen}
            >
                <div className="mb-10">
                    <Link href="/" className="text-3xl font-semibold text-brandBlue hover:text-brandBlue">
                        AcaLink
                    </Link>
                </div>
                <div className="flex flex-col gap-10">
                    <Link
                        href="/"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/' ? 'text-brandBlue border-b border-brandBlue' : 'text-brandGray-darkest'}`}>
                        <AiOutlineHome/>
                        <span>Home</span>
                    </Link>
                    <Link
                        href="/search-positions"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/search-positions' ? 'text-brandBlue border-b border-brandBlue' : 'text-brandGray-darkest'}`}>
                        <AiOutlineHome/>
                        <span>Search positions</span>
                    </Link>
                    <Link
                        href="/cv-guide"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/cv-guide' ? 'text-brandBlue border-b border-brandBlue' : 'text-brandGray-darkest'}`}>
                        <MdOutlineTextSnippet/>
                        <span>CV guide</span>
                    </Link>
                </div>
            </Drawer>
        </nav>
    );
};

export default Navbar;
