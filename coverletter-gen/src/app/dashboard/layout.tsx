import { UserButton } from "@clerk/nextjs";
import { ReactNode } from "react";
import LetterHistory from "@/components/LetterHistory";

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        CoverLetterGen
                    </h1>
                    <UserButton afterSignOutUrl="/" />
                </div>
            </header>

            <div className="flex">
                {/* Sidebar */}
                <aside className="w-80 bg-white border-r border-gray-200 min-h-[calc(100vh-73px)] p-4 hidden lg:block">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Your Letters
                    </h2>
                    <LetterHistory />
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
