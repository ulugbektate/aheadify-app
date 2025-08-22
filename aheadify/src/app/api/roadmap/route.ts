import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function addDays(d: Date, days: number) {
	const c = new Date(d)
	c.setDate(c.getDate() + days)
	return c
}

export async function POST(request: Request) {
	const { userId } = await request.json()
	if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 })
	const start = new Date()
	const end = addDays(start, 29)
	const roadmap = await prisma.roadmap.create({
		data: { userId, startDate: start, endDate: end },
		select: { id: true },
	})
	// create 30 days with 3 tasks each (placeholders)
	for (let i = 0; i < 30; i++) {
		const day = await prisma.roadmapDay.create({
			data: { roadmapId: roadmap.id, index: i, unlockDate: addDays(start, i) },
			select: { id: true },
		})
		await prisma.task.createMany({
			data: [
				{ roadmapDayId: day.id, type: 'QUIZ', questionIds: [], prompt: null },
				{ roadmapDayId: day.id, type: 'WRITING', questionIds: [], prompt: 'Write 3-4 sentences about your day.' },
				{ roadmapDayId: day.id, type: 'VOCAB', questionIds: [], prompt: null },
			],
		})
	}
	return NextResponse.json({ ok: true })
}

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url)
	const userId = searchParams.get('userId')
	if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 })
	const today = new Date()
	const roadmap = await prisma.roadmap.findFirst({ where: { userId } })
	if (!roadmap) return NextResponse.json({ tasks: [] })
	const day = await prisma.roadmapDay.findFirst({
		where: { roadmapId: roadmap.id, unlockDate: { lte: today } },
		orderBy: { index: 'desc' },
	})
	if (!day) return NextResponse.json({ tasks: [] })
	const tasks = await prisma.task.findMany({ where: { roadmapDayId: day.id } })
	return NextResponse.json({ tasks, dayIndex: day.index })
}