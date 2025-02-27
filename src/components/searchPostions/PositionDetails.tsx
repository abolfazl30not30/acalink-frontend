import React from 'react';
import { IoBookmarkOutline } from "react-icons/io5";
import { MdOutlineMoreVert } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
import { MdOutlineApartment } from "react-icons/md";
import { FaBuilding } from "react-icons/fa6";
import { MdOutlineAccessTimeFilled } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import {Button, Divider} from "antd";

const PositionDetails: React.FC = () => {

    return (
        <div className="px-12 py-7 flex flex-col gap-2">
            <div className="flex justify-between">
                <h4 className="text-2xl font-[500]">Position title</h4>
                <div className="flex gap-2">
                    <button className="text-brandGray-darkest text-[2rem]">
                        <IoBookmarkOutline/>
                    </button>
                    <button className="text-brandGray-darkest text-[2rem]">
                        <MdOutlineMoreVert />
                    </button>
                </div>
            </div>
            <div className="flex flex-col gap-5 mt-6">
                <div className="flex gap-20">
                    <div className="text-brandGray-darkest flex gap-2 items-center">
                        <MdLocationPin className="text-xl"/>
                        <span>Country</span>
                    </div>
                    <div className="text-brandGray-darkest flex gap-2 items-center">
                        <MdOutlineApartment className="text-xl"/>
                        <span>Institution</span>
                    </div>
                </div>
                <div className="flex gap-20">
                    <div className="text-brandGray-darkest flex gap-2 items-center">
                        <FaBuilding className="text-xl"/>
                        <span>Department</span>
                    </div>
                </div>
                <div className="flex gap-10">
                    <div className="text-brandGray-darkest flex gap-2 items-center">
                        <MdOutlineAccessTimeFilled className="text-xl"/>
                        <span>Deadline : </span>
                        <span className='text-brandGray'>Sep 12, 2025</span>
                    </div>
                    <div className="text-brandGray-darkest flex gap-2 items-center">
                        <span>Start date : </span>
                        <span className='text-brandGray'>Sep 12, 2025</span>
                    </div>
                    <div>
                        <span className="text-[#595959] text-sm rounded-full px-3 py-1 bg-brandGray-lightest">Funded</span>
                    </div>
                </div>
                <div className='mt-5'>
                    <Button size="large" type="primary" className="!px-5">
                        <IoSend />
                        <span>Apply</span>
                    </Button>
                </div>
            </div>
            <Divider />
            <div className="flex flex-col gap-4 ">
                <div className="text-brandBlack flex gap-1">
                    <span>Posted by:</span>
                    <h4>Professor Dan Norman</h4>
                </div>
                <div>
                    <p className="text-brandGray">Please apply only through AcaLink. Direct emails to the professor may not be reviewed. </p>
                </div>
                <div className="text-brandBlack flex flex-col gap-3">
                    <h5 className="text-xl font-[500]">
                        Description
                    </h5>
                    <p>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nib euismod
                        tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisienim ad minim veniam,
                        quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
                        consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie
                        consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto
                        odio dignissim qui blandit  praesent luptatum zzril delenit augue duis dolore te feugait
                        nulla Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nib
                        tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisienim ad minim veniam,
                        quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
                        consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie
                        consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto
                        odio dignissim qui blandit  praesent luptatum zzril delenit augue duis dolore te feugait
                        nulla Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nib
                        tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisienim ad minim veniam,
                        quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
                        consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie
                        consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto
                        odio dignissim qui blandit  praesent luptatum zzril delenit augue duis dolore te feugait
                        nulla Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nib
                        tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisienim ad minim veniam,
                        quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
                        consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie
                        consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto
                        odio dignissim qui blandit  praesent luptatum zzril delenit augue duis dolore te feugait
                        nulla facilisi.h
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PositionDetails;
