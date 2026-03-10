import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import authRouter from './routes/auth/index.js'
import { authMiddleware } from './middleware/auth.js'
import userRouter from './routes/user/index.js'

const app = new Hono()
const port = Number(process.env.PORT) || 3000

app.get('/', (c) => {
	return c.json({
		success: true,
		message: 'Hello Hono!',
	})
})

app.route('/auth', authRouter)
app.use('*', authMiddleware)
app.route('/user', userRouter)

serve(
	{
		fetch: app.fetch,
		port: port,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`)
	},
)
