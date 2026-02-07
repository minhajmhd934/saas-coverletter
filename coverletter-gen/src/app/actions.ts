'use server';

import OpenAI from 'openai';
import { db } from '@/lib/db';
import { coverLetters } from '@/db/schema';
import { auth } from '@clerk/nextjs/server';
import { eq, and } from 'drizzle-orm';

const client = new OpenAI({
    baseURL: "https://models.inference.ai.azure.com", // GitHub Models endpoint
    apiKey: process.env.GITHUB_TOKEN,
});

export async function generateLetter(resume: string, jobDescription: string) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    try {
        const response = await client.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an expert career coach. Write a compelling, unique, and professional cover letter based on the user's resume and the job description provided. Keep it concise (under 400 words) and persuasive. Return ONLY the cover letter content in Markdown format."
                },
                {
                    role: "user",
                    content: `RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jobDescription}`
                }
            ],
            model: "gpt-4o", // Using gpt-4o as proxy for high quality model availability in GitHub Models
            temperature: 0.7,
            max_tokens: 1000,
        });

        const generatedText = response.choices[0].message.content || "Failed to generate.";

        // Save to DB
        await db.insert(coverLetters).values({
            userId,
            jobDescription,
            resumeText: resume,
            generatedText,
        });

        return { success: true, text: generatedText, id: "new-id-placeholder" }; // Ideally return ID too
    } catch (error) {
        console.error("Error generating letter:", error);
        return { success: false, error: "Failed to generate letter." };
    }
}

export async function getLetter(id: number) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const [letter] = await db.select().from(coverLetters).where(and(eq(coverLetters.id, id), eq(coverLetters.userId, userId)));

    return letter;
}
