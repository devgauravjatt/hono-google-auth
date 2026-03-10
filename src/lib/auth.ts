import jwt from 'jsonwebtoken'

const ACCESS_SECRET = process.env.JWT_SECRET

export function createAccessToken(userId: number) {
	return jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: '15m' })
}

export function createRefreshToken(userId: number) {
	return jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: '30d' })
}

export function verifyAccess(token: string) {
	return jwt.verify(token, ACCESS_SECRET)
}

export function verifyRefresh(token: string) {
	return jwt.verify(token, ACCESS_SECRET)
}
