import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const coverLetters = pgTable("cover_letters", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id").notNull(),
    jobDescription: text("job_description").notNull(),
    resume: text("resume").notNull(),
    generatedText: text("generated_text").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
