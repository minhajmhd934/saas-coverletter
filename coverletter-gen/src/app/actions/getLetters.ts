"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getLetters() {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    return await db
        .select()
        .from(coverLetters)
        .where(eq(coverLetters.userId, userId))
        .orderBy(desc(coverLetters.createdAt));
}
