import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const usersTable = sqliteTable('users', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	googleId: text('google_id').unique(),
	name: text('name'),
	email: text('email').unique(),
	avatar: text('avatar'),
})

export const refreshTokensTable = sqliteTable('refresh_tokens', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	userId: integer('user_id'),
	token: text('token'),
	expiresAt: integer('expires_at'),
})
