import type {Metadata} from "next";
import "../styles/globals.css";
import {Roboto_Condensed} from 'next/font/google';
import {AntdRegistry} from '@ant-design/nextjs-registry';

const robotoCondensed = Roboto_Condensed({
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: "AcaLink",
    description: "Connects you directly with professors\n",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={robotoCondensed.className}>
                <AntdRegistry>{children}</AntdRegistry>
            </body>
        </html>
    );
}
