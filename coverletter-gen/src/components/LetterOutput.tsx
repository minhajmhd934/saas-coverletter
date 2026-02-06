"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Copy, Check, Loader2 } from "lucide-react";

interface LetterOutputProps {
    letter: string;
    isLoading: boolean;
}

export default function LetterOutput({ letter, isLoading }: LetterOutputProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(letter);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[600px] flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                    Generated Cover Letter
                </h2>
                {letter && !isLoading && (
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        {copied ? (
                            <>
                                <Check className="w-4 h-4" />
                                Copied!
                            </>
                        ) : (
                            <>
                                <Copy className="w-4 h-4" />
                                Copy
                            </>
                        )}
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-auto">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <Loader2 className="w-8 h-8 animate-spin mb-4" />
                        <p>Generating your cover letter...</p>
                    </div>
                ) : letter ? (
                    <div className="prose prose-sm max-w-none">
                        <ReactMarkdown>{letter}</ReactMarkdown>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <p>Your generated cover letter will appear here</p>
                    </div>
                )}
            </div>
        </div>
    );
}
