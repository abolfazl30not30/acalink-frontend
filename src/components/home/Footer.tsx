import React from 'react'
import Link from 'next/link'
import {FaEnvelope, FaInstagram, FaLinkedinIn, FaTelegramPlane , FaWhatsapp,} from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";

const Footer: React.FC = () => {
    return (
        <footer className="flex justify-center w-full bg-white text-gray-700 px-10 md:px-28">
            <div className="place-content-center py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 ">
                <div className="col-span-full md:col-span-1 mb-6 md:mb-0">
                    <h2 className="text-brandBlack-dark font-semibold text-2xl mb-2">AceLink</h2>
                    <p className="text-sm leading-relaxed text-brandGray-darkest ">
                        AcaLink streamlines graduate recruitment with
                        AI-driven matching. Students discover tailored
                        opportunities, while professors share positions
                        and identify the best candidates with ease.
                    </p>
                </div>

                <div className="py-3 md:col-span-2 gap-2 md:gap-0 md:place-content-evenly grid grid-flow-col grid-rows-4 sm:grid-rows-3">
                    <Link href="/">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">Home</span>
                    </Link>
                    <Link href="/search-positions">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">Search positions</span>
                    </Link>
                    <Link href="/cv-guide">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">CV guide</span>
                    </Link>

                    <Link href="/">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">For professors</span>
                    </Link>
                    <Link href="/">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">Post a position</span>
                    </Link>
                    <Link href="/">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">Funded positions</span>
                    </Link>

                    <Link href="/">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">Contact us</span>
                    </Link>
                    <Link href="/about-us">
                        <span className="block text-brandGray-darkest hover:text-brandBlue">About us</span>
                    </Link>
                </div>
                {/* Social Icons */}
                <div className="py-3 mt-4 md:mt-0 sm:flex flex-col  items-end">
                    <div className="grid md:grid-cols-3 grid-cols-4 gap-10 sm:gap-7 text-brandBlue">
                        <a
                            href="#"
                            aria-label="Email"
                            className="text-brandBlue hover:text-brandBlue-hover text-[2rem] md:text-[1.5rem]"
                        >
                            <MdOutlineMail/>
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            className="text-brandBlue hover:text-brandBlue-hover text-[2rem] md:text-[1.5rem]"
                        >
                            <FaInstagram/>
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="text-brandBlue hover:text-brandBlue-hover text-[2rem] md:text-[1.5rem]"
                        >
                            <FaLinkedinIn/>
                        </a>

                        <a
                            href=""
                            target="_blank"
                            rel="noreferrer"
                            aria-label="X"
                            className="text-brandBlue hover:text-brandBlue-hover text-[2rem] md:text-[1.5rem]"
                        >
                            <FaXTwitter/>
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="WhatsApp"
                            className="text-brandBlue hover:text-brandBlue-hover text-[2rem] md:text-[1.5rem]"
                        >
                            <FaWhatsapp/>
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Telegram"
                            className="text-brandBlue hover:text-brandBlue-hover text-[2rem] md:text-[1.5rem]"
                        >
                            <FaTelegramPlane/>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
