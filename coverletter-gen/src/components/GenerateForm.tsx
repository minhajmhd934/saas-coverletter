"use client";

import { useState } from "react";
import { generateLetter } from "@/app/actions/generateLetter";
import { Loader2, Sparkles } from "lucide-react";

interface GenerateFormProps {
    onGenerate: (letter: string) => void;
    setIsLoading: (loading: boolean) => void;
}

export default function GenerateForm({
    onGenerate,
    setIsLoading,
}: GenerateFormProps) {
    const [resume, setResume] = useState("");
    const [jobDescription, setJobDescription] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!resume.trim() || !jobDescription.trim()) {
            alert("Please fill in both fields");
            return;
        }

        setIsLoading(true);
        try {
            const result = await generateLetter(resume, jobDescription);
            onGenerate(result.generatedText);
        } catch (error) {
            console.error("Error generating letter:", error);
            alert("Failed to generate cover letter. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Input Details
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label
                        htmlFor="resume"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Your Resume
                    </label>
                    <textarea
                        id="resume"
                        value={resume}
                        onChange={(e) => setResume(e.target.value)}
                        placeholder="Paste your resume here..."
                        className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="jobDescription"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Job Description
                    </label>
                    <textarea
                        id="jobDescription"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Paste the job description here..."
                        className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={!resume.trim() || !jobDescription.trim()}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Sparkles className="w-5 h-5" />
                    Generate Cover Letter
                </button>
            </form>
        </div>
    );
}
