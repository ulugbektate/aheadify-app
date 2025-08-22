import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
	const body = await request.json()
	const { name, email, telegram } = body
	if (!name || !email) return NextResponse.json({ error: 'name and email required' }, { status: 400 })
	const user = await prisma.user.upsert({
		where: { email },
		update: { name, telegram },
		create: { name, email, telegram },
	})
	return NextResponse.json({ user })
}

export async function GET() {
	const top = await prisma.user.findMany({
		orderBy: [{ xp: 'desc' }],
		take: 20,
		select: { id: true, name: true, xp: true, streakDays: true },
	})
	return NextResponse.json({ leaderboard: top })
}