
import React from "react";
import MessageDetails from "@/components/panel/messages/MessageDetails";
import Link from "next/link";
import { IoMdArrowRoundBack } from "react-icons/io";
type PageProps = {
    params: Promise<{ ticketId: string }>;
};
export default async function TicketPage({ params }: PageProps) {
    const { ticketId } = await params;
    return (
        <>
            {/* header */}
            <div className="px-3 bg-brandBlue-darkest text-white flex justify-center items-center py-5">
                <div className='flex items-center w-full md:w-2/3'>
                    <div className="flex-1">
                        <Link className="flex items-center" href="/panel/messages">
                            <IoMdArrowRoundBack/>
                            <span className="ml-1">Back</span>
                        </Link>
                    </div>
                    <h2 className="flex-1 text-center text-2xl font-medium">Messages</h2>
                    <div className="flex-1">{/* empty placeholder */}</div>
                </div>
            </div>


            {/* content */}
            <div className="p-5 md:p-0 w-full flex justify-center bg-mainBackground">
                <div className="my-10 w-full md:w-2/3 bg-white py-5 md:py-10 px-9 md:px-16">
                    <MessageDetails ticketId={ticketId} />
                </div>
            </div>
        </>
    );
}
