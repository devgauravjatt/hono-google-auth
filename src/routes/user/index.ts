import { Hono } from 'hono'
import type { Variables } from '../../types/index.js'
import db from '../../db/index.js'

const userRouter = new Hono<{ Variables: Variables }>()

userRouter.get('/profile', async (c) => {
	const userId = c.get('user').userId

	const result = await db.query.usersTable.findFirst({
		where: (users, { eq }) => eq(users.id, userId),
	})

	return c.json({
		success: true,
		user: result,
	})
})

export default userRouter
