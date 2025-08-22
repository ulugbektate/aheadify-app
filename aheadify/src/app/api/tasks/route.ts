import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url)
	const category = (searchParams.get('category') || 'VOCABULARY') as any
	const questions = await prisma.question.findMany({ where: { category }, take: 5 })
	return NextResponse.json({ questions })
}

export async function POST(request: Request) {
	const body = await request.json()
	const { userId, taskId, score, feedback } = body
	if (!userId || !taskId) return NextResponse.json({ error: 'userId and taskId required' }, { status: 400 })
	await prisma.taskCompletion.create({ data: { userId, taskId, score: score ?? null, feedback: feedback ?? null } })
	const xpGain = typeof score === 'number' ? Math.max(1, Math.min(10, score)) : 5
	await prisma.user.update({ where: { id: userId }, data: { xp: { increment: xpGain } } })
	return NextResponse.json({ ok: true, xpGain })
}