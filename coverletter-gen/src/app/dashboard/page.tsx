"use client";

import { useState } from "react";
import GenerateForm from "@/components/GenerateForm";
import LetterOutput from "@/components/LetterOutput";

export default function DashboardPage() {
    const [generatedLetter, setGeneratedLetter] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Generate Cover Letter
            </h1>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Left Panel - Input Form */}
                <GenerateForm
                    onGenerate={setGeneratedLetter}
                    setIsLoading={setIsLoading}
                />

                {/* Right Panel - Output */}
                <LetterOutput letter={generatedLetter} isLoading={isLoading} />
            </div>
        </div>
    );
}
