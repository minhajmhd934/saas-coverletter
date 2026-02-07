import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { db } from '@/lib/db';
import { coverLetters } from '@/db/schema';
import { auth } from '@clerk/nextjs/server';
import { desc, eq } from 'drizzle-orm';
import { LayoutDashboard, FileText, PlusCircle } from 'lucide-react';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { userId } = await auth();
    if (!userId) return null;

    const history = await db.select().from(coverLetters).where(eq(coverLetters.userId, userId)).orderBy(desc(coverLetters.createdAt));

    return (
        <div className="flex h-screen bg-slate-950 text-white overflow-hidden">
            <aside className="w-72 border-r border-slate-800 bg-slate-900/50 flex flex-col backdrop-blur-xl">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
                        <LayoutDashboard className="w-5 h-5 text-purple-500" />
                        CoverGen
                    </Link>
                    <UserButton afterSignOutUrl="/" />
                </div>

                <div className="p-4">
                    <Link href="/dashboard">
                        <button className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 px-4 rounded-lg transition-all shadow-lg shadow-purple-500/20">
                            <PlusCircle className="w-4 h-4" />
                            New Letter
                        </button>
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">History</h3>
                    {history.length === 0 && (
                        <div className="text-sm text-slate-600 px-2 italic">No letters yet</div>
                    )}
                    {history.map((letter) => (
                        <Link key={letter.id} href={`/dashboard?id=${letter.id}`} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors text-sm text-slate-300 hover:text-white group">
                            <FileText className="w-4 h-4 text-slate-500 group-hover:text-purple-400" />
                            <span className="truncate">{letter.jobDescription.substring(0, 25) || "Untitled"}...</span>
                        </Link>
                    ))}
                </nav>
            </aside>
            <main className="flex-1 overflow-hidden relative">
                {children}
            </main>
        </div>
    );
}
