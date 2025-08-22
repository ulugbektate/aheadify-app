import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
	const { email } = await request.json()
	if (!email) return NextResponse.json({ error: 'email required' }, { status: 400 })
	const user = await prisma.user.upsert({
		where: { email },
		update: {},
		create: { email, name: email.split('@')[0] },
	})
	const token = crypto.randomUUID()
	const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
	await prisma.session.create({ data: { userId: user.id, token, expiresAt } })
	const res = NextResponse.json({ ok: true, user })
	cookies().set('session', token, { httpOnly: true, secure: true, sameSite: 'lax', expires: expiresAt, path: '/' })
	return res
}