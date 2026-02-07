'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { generateLetter, getLetter } from '@/app/actions';
import ReactMarkdown from 'react-markdown';
import { Loader2, Copy, Check, Sparkles, FileText } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

export default function DashboardPage() {
    const searchParams = useSearchParams();
    const idStr = searchParams.get('id');
    const id = idStr ? parseInt(idStr) : null;

    const [resume, setResume] = useState('');
    const [jobDesc, setJobDesc] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (id) {
            setLoading(true);
            getLetter(id).then(letter => {
                if (letter) {
                    setResume(letter.resumeText || '');
                    setJobDesc(letter.jobDescription || '');
                    setResult(letter.generatedText || '');
                }
            }).finally(() => setLoading(false));
        } else {
            // Reset if no ID
            // Optional: keep inputs if user is navigating back to 'new'
            setResume('');
            setJobDesc('');
            setResult('');
        }
    }, [id]);

    async function handleGenerate() {
        if (!resume || !jobDesc) return;
        setLoading(true);
        setResult('');

        try {
            const res = await generateLetter(resume, jobDesc);
            if (res.success && res.text) {
                setResult(res.text);
                // Ideally redirect to the new ID or update history, but for MVP just showing result is fine.
                // To refresh history, we might need to refresh the router.
            } else {
                // handle error
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(result);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-full flex flex-col md:flex-row gap-6 p-6">
            {/* Left Input */}
            <div className="w-full md:w-1/2 flex flex-col gap-4 h-full overflow-hidden">
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 flex-1 flex flex-col gap-4 backdrop-blur-sm overflow-hidden">
                    <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-200">
                        <span className="bg-purple-500/10 text-purple-400 p-1.5 rounded-lg"><Sparkles className="w-4 h-4" /></span>
                        Input Details
                    </h2>

                    <div className="flex-1 flex flex-col gap-2 min-h-0">
                        <label className="text-sm font-medium text-slate-400">Your Resume</label>
                        <textarea
                            className="flex-1 w-full bg-slate-950/50 border border-slate-800 rounded-lg p-3 text-sm focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none resize-none transition-all placeholder:text-slate-600 text-slate-300"
                            placeholder="Paste your resume text here..."
                            value={resume}
                            onChange={(e) => setResume(e.target.value)}
                        />
                    </div>

                    <div className="flex-1 flex flex-col gap-2 min-h-0">
                        <label className="text-sm font-medium text-slate-400">Job Description</label>
                        <textarea
                            className="flex-1 w-full bg-slate-950/50 border border-slate-800 rounded-lg p-3 text-sm focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none resize-none transition-all placeholder:text-slate-600 text-slate-300"
                            placeholder="Paste the job description here..."
                            value={jobDesc}
                            onChange={(e) => setJobDesc(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={loading || !resume || !jobDesc}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                        {loading ? 'Generating...' : 'Generate Cover Letter'}
                    </button>
                </div>
            </div>

            {/* Right Output */}
            <div className="w-full md:w-1/2 h-full overflow-hidden">
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 h-full flex flex-col backdrop-blur-sm relative overflow-hidden">
                    {!result ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-slate-500 gap-4">
                            <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center">
                                <FileText className="w-8 h-8 text-slate-600" />
                            </div>
                            <p>Generated letter will appear here</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
                                <h2 className="font-semibold text-slate-200">Generated Letter</h2>
                                <button
                                    onClick={copyToClipboard}
                                    className="text-xs flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-md transition-colors"
                                >
                                    {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                                    {copied ? 'Copied' : 'Copy'}
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto pr-2 prose prose-invert prose-sm max-w-none text-slate-300">
                                <ReactMarkdown>{result}</ReactMarkdown>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
