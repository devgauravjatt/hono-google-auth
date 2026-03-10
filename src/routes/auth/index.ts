import { googleAuth } from '@hono/oauth-providers/google'
import { Hono } from 'hono'
import db from '../../db/index.js'
import { usersTable, refreshTokensTable } from '../../db/schema.js'
import type { Variables } from '../../types/index.js'
import { createAccessToken, createRefreshToken, verifyRefresh } from '../../lib/auth.js'
import { eq } from 'drizzle-orm'

const authRouter = new Hono<{ Variables: Variables }>()

authRouter.use(
	'/google',
	googleAuth({
		client_id: process.env.GOOGLE_CLIENT_ID,
		client_secret: process.env.GOOGLE_CLIENT_SECRET,
		redirect_uri: process.env.GOOGLE_REDIRECT_URI,
		scope: ['openid', 'email', 'profile'],
	}),
)

authRouter.get('/google', async (c) => {
	const user = c.get('user-google')

	if (!user) {
		return c.json({ success: false, error: 'failed to google auth' }, 500)
	}

	let user_id = 0

	const existingUser = await db.query.usersTable.findFirst({
		where: (usersTable, { eq }) => eq(usersTable.email, user.email),
	})

	if (existingUser) {
		user_id = existingUser.id
	} else {
		const newUser = await db
			.insert(usersTable)
			.values({
				googleId: user.id,
				email: user.email,
				name: user.name,
				avatar: user.picture,
			})
			.returning()

		user_id = newUser[0].id
	}

	const accessToken = createAccessToken(user_id)
	const refreshToken = createRefreshToken(user_id)

	await db.insert(refreshTokensTable).values({
		userId: user_id,
		token: refreshToken,
		// token expires in 30 days
		expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
	})

	return c.json({
		accessToken,
		refreshToken,
	})
})

authRouter.post('/refresh', async (c) => {
	const { refreshToken } = await c.req.json()

	if (!refreshToken) {
		return c.json({ success: false, error: 'Refresh token is required' }, 400)
	}

	const token = await db.query.refreshTokensTable.findFirst({
		where: eq(refreshTokensTable.token, refreshToken),
	})

	if (!token) {
		return c.json({ success: false, error: 'Invalid refresh token' }, 401)
	}

	try {
		const payload: any = verifyRefresh(refreshToken)

		const accessToken = createAccessToken(payload.userId)

		return c.json({ success: true, accessToken })
	} catch {
		return c.json({ success: false, error: 'Invalid refresh token' }, 401)
	}
})

authRouter.post('/logout', async (c) => {
	const { refreshToken } = await c.req.json()

	if (!refreshToken) {
		return c.json({ success: false, error: 'Refresh token is required' }, 400)
	}

	await db.delete(refreshTokensTable).where(eq(refreshTokensTable.token, refreshToken))

	return c.json({ success: true, message: 'Logged out successfully' })
})

export default authRouter
