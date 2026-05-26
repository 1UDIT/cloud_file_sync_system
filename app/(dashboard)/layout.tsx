"use client";

import { useState } from "react";

import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-[#0B1120]">

            <Sidebar
                open={open}
                setOpen={setOpen}
            />

            <div className="flex-1 flex flex-col min-w-0">

                <Header setOpen={setOpen} />

                <main className="flex-1  overflow-auto p-3 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}