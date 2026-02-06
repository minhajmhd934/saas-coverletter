"use client";

import { useEffect, useState } from "react";
import { getLetters } from "@/app/actions/getLetters";
import { FileText, Loader2 } from "lucide-react";

interface Letter {
    id: string;
    userId: string;
    jobDescription: string;
    resume: string;
    generatedText: string;
    createdAt: Date;
}

export default function LetterHistory() {
    const [letters, setLetters] = useState<Letter[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLetters() {
            try {
                const data = await getLetters();
                setLetters(data as Letter[]);
            } catch (error) {
                console.error("Error fetching letters:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchLetters();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            </div>
        );
    }

    if (letters.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No letters yet</p>
                <p className="text-xs text-gray-400 mt-1">
                    Generate your first cover letter
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {letters.map((letter) => (
                <div
                    key={letter.id}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                    <div className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-indigo-600 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                                {letter.jobDescription.substring(0, 50)}...
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                {new Date(letter.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
