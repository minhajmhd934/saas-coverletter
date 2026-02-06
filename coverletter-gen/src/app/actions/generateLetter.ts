"use server";

import { auth } from "@clerk/nextjs/server";
import OpenAI from "openai";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";

export async function generateLetter(resume: string, jobDescription: string) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    const openai = new OpenAI({
        apiKey: process.env.GITHUB_TOKEN,
        baseURL: process.env.GITHUB_API_BASE_URL,
    });

    const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo",
        messages: [
            {
                role: "system",
                content:
                    "You are an expert career coach specializing in creating compelling, unique cover letters that stand out to hiring managers. Write professional, personalized cover letters that highlight relevant experience and skills.",
            },
            {
                role: "user",
                content: `Write a compelling, professional cover letter based on this resume and job description.\n\nRESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jobDescription}`,
            },
        ],
        temperature: 0.7,
        max_tokens: 1000,
    });

    const generatedText = completion.choices[0].message.content || "";

    // Save to database
    const [savedLetter] = await db
        .insert(coverLetters)
        .values({
            userId,
            resume,
            jobDescription,
            generatedText,
        })
        .returning();

    return savedLetter;
}
