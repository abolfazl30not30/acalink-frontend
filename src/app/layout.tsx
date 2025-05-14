import React from "react";
import type {Metadata} from "next";
import "../styles/globals.css";
import {Roboto_Condensed} from 'next/font/google';
import '@ant-design/v5-patch-for-react-19';
import {QueryClient} from '@tanstack/react-query';
import {Providers} from "@/components/Providers";


const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});

const robotoCondensed = Roboto_Condensed({
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: "AcaLink",
    description: "Connects you directly with professors",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className={robotoCondensed.className}>
            <Providers>
                {children}
            </Providers>
        </body>
        </html>
    );
}
