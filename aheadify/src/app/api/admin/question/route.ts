import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
	const body = await request.json()
	const { prompt, category, options, answerIndex } = body
	if (!prompt || !category || !options || typeof answerIndex !== 'number') {
		return NextResponse.json({ error: 'invalid body' }, { status: 400 })
	}
	const q = await prisma.question.create({ data: { prompt, category, options, answerIndex } })
	return NextResponse.json({ question: q })
}