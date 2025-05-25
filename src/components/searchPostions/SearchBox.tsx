"use client"
import React, {Suspense, useState} from 'react';
import ProgramDropdown from "@/components/searchPostions/filterDropdown/ProgramDropdown";
import DeadlineDropdown from "@/components/searchPostions/filterDropdown/DeadlineDropdown";
import LocationDropdownDrawer from "@/components/searchPostions/filterDropdown/LocationDropdownDrawer";
import UniversityDropdownDrawer from "@/components/searchPostions/filterDropdown/UniversityDropdownDrawer";
import DepartmentDropdownDrawer from "@/components/searchPostions/filterDropdown/DepartmentDropdownDrawer";
import FundingDropdownDrawer from "@/components/searchPostions/filterDropdown/FundingDropdownDrawer";
import {Skeleton, Space} from "antd";
import SearchInputBox from "@/components/home/SearchInputBox";

const SearchBox: React.FC = () => {
    return (
        <section className="px-4 bg-brandBlue-light pt-10 pb-8 flex flex-col items-center justify-center">
            <div>
                <span
                    className="pb-3 font-bold text-4xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">AcaLink</span>
            </div>
            <div className="mt-10 space-x-2 flex flex-col sm:flex-row">
                <span
                    className="text-center pb-1 font-[500] text-xl sm:text-xl text-brandBlue border-b-[0.15rem] border-brandBlue">Upload Your CV</span>
                <span className="hidden sm:inline text-xl text-brandDarkGray">__</span>
                <span className="mt-4 sm:mt-0 text-xl text-brandDarkGray">Get recommended positions</span>
            </div>
            <div className="mt-5 w-full md:w-1/2">
                <Suspense
                    fallback={
                        <div className="flex flex-col sm:flex-row gap-4 md:gap-0 w-full">
                            <Space.Compact className="w-full">
                                <Skeleton.Input
                                    active
                                    style={{width: "100%", height: 50}}
                                />
                                <Skeleton.Button
                                    active
                                    style={{width: 120, height: 50}}
                                />
                            </Space.Compact>
                        </div>
                    }
                >
                    <SearchInputBox/>
                </Suspense>
            </div>
            <div className="mt-6">
                <div className="overflow-x-auto ">
                    <div className="inline-flex space-x-3 px-4">
                        <div className="shrink-0"><ProgramDropdown/></div>
                        <div className="shrink-0"><FundingDropdownDrawer/></div>
                        <div className="shrink-0"><LocationDropdownDrawer pageSize={20}/></div>
                        <div className="shrink-0">
                            <UniversityDropdownDrawer pageSize={10}/>
                        </div>
                        <div className="shrink-0">
                            <DepartmentDropdownDrawer pageSize={10}/>
                        </div>
                        <div className="shrink-0"><DeadlineDropdown/></div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default SearchBox;
