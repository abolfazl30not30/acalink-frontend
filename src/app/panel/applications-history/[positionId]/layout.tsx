import React from "react";
import Link from "next/link";
import {IoMdArrowRoundBack} from "react-icons/io";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        <div className="px-3 bg-brandBlue-darkest text-white flex justify-center items-center py-5">
            <div className='flex items-center w-full md:w-2/3'>
                <div className="flex-1">
                    <Link className="flex items-center" href="/panel/applications-history">
                        <IoMdArrowRoundBack/>
                        <span className="ml-1">Back</span>
                    </Link>
                </div>
                <h2 className="flex-1 text-center text-2xl font-medium">Preview</h2>
                <div className="flex-1">{/* empty placeholder */}</div>
            </div>
        </div>
      {children}
    </div>
  );
}
