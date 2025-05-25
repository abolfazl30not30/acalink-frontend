/* eslint-disable */
"use client"

import React, { useState} from 'react';
import Image from 'next/image';
import SearchInputBox from "@/components/home/SearchInputBox";
import {Suspense} from "react";
import { Skeleton, Space } from "antd";

const Header: React.FC = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };
    return (
        <header className="flex justify-center item-center p-9 md:p-20 bg-mainBackground">
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
                <div className="">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-medium text-brandDarkGray-darkest">Looking for a fully funded position? </h2>
                        <h3 className="mt-5 text-2xl text-brandDarkGray-light ">Master’s, PhD, Postdoc</h3>
                    </div>

                    <div className="mt-10 md:pl-10 flex flex-col justify-center">
                        <div className="flex justify-center md:justify-start">
                            <div className="block md:hidden mx-5 md:mx-10 w-10 md:w-18 transform -scale-x-100">
                                <Image
                                    src="/Image/arrow.svg"
                                    alt="arrow svg image"
                                    layout="responsive"
                                    width={200}
                                    height={300}
                                />
                            </div>
                            <div>
                                <span className="pb-3 font-bold text-4xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">AcaLink</span>
                            </div>
                            <div className="mx-5 md:mx-10 w-10 md:w-18">
                                <Image
                                    src="/Image/arrow.svg"
                                    alt="arrow svg image"
                                    layout="responsive"
                                    width={200}
                                    height={300}
                                />
                            </div>
                        </div>
                        <div className="md:pl-8 mt-7 md:mt-5 text-center md:text-left">
                            <h1 className="text-3xl font-medium text-brandDarkGray-darkest">connects you directly with professors</h1>
                            <h2 className="mt-3 text-2xl text-brandDarkGray-light">actively seeking students like you.</h2>
                        </div>
                    </div>
                    <div className="mt-10 flex justify-center">
                        <Suspense
                            fallback={
                                <div className="flex flex-col sm:flex-row gap-4 md:gap-0 w-full">
                                    <Space.Compact className="w-full">
                                        <Skeleton.Input
                                            active
                                            style={{ width: "100%", height: 50 }}
                                        />
                                        <Skeleton.Button
                                            active
                                            style={{ width: 120, height: 50 }}
                                        />
                                    </Space.Compact>
                                </div>
                            }
                        >
                            <SearchInputBox />
                        </Suspense>
                    </div>
                </div>
                <div>
                    <div className="w-full max-w-3xl mx-auto">
                        <Image
                            src="/Image/headerImage.svg"
                            alt="header image about think and find the position for apply"
                            layout="responsive"
                            width={600}
                            height={400}
                        />
                    </div>
                </div>
            </div>

        </header>

    );
};

export default Header;
