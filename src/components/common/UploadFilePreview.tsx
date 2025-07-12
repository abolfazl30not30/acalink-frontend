/* -----------------------------------------------------------
   components/common/UploadFilePreview.tsx
   ----------------------------------------------------------- */
"use client";

import React from "react";
import { Button } from "antd";
import { FaFileLines } from "react-icons/fa6";
import { AiOutlineDelete } from "react-icons/ai";

interface Props {
    name: string;
    url?: string;
    onRemove: () => void;
}

const UploadFilePreview: React.FC<Props> = ({ name, url, onRemove }) => (
    <div className="bg-white w-full border rounded py-2 px-3 flex justify-between items-center">
        <div className="flex items-center gap-5">
            <FaFileLines className="text-brandBlue-darkest text-2xl bg-[#F5F9FC] rounded p-2" />
            {url ? (
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                >
                    {name}
                </a>
            ) : (
                <span>{name}</span>
            )}
        </div>

        <Button type="link" danger icon={<AiOutlineDelete />} onClick={onRemove} />
    </div>
);

export default UploadFilePreview;
