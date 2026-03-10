import { verifyAccess } from '../lib/auth.js'
import { createMiddleware } from 'hono/factory'
import type { Context } from 'hono'
import type { Variables, JwtPayload } from '../types/index.js'

export const authMiddleware = createMiddleware(
	async (c: Context<{ Variables: Variables }>, next) => {
		const token = c.req.header('Authorization')?.replace('Bearer ', '')

		if (!token) {
			return c.json({ error: 'Unauthorized' }, 401)
		}

		try {
			const user = verifyAccess(token) as JwtPayload
			c.set('user', user)
			await next()
		} catch {
			return c.json({ error: 'Invalid token' }, 401)
		}
	},
)
