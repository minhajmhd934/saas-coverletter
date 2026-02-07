import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: text('id').primaryKey(),
    email: text('email').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const coverLetters = pgTable('cover_letters', {
    id: serial('id').primaryKey(),
    userId: text('user_id').notNull().references(() => users.id), // References Clerk user ID
    jobDescription: text('job_description').notNull(),
    resumeText: text('resume_text'),
    generatedText: text('generated_text').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
