import { NextResponse } from 'next/server'

export async function POST(request: Request) {
	const { text } = await request.json()
	if (!text) return NextResponse.json({ error: 'text required' }, { status: 400 })
	// Mock feedback for MVP
	const band = 5 + Math.min(3, Math.floor(text.length / 50))
	const explanation = 'Baholash matn uzunligi va ravonligiga asoslangan (MVP mock).'
	const tip = 'Bir murakkab gapdan foydalaning va imlo xatolarini tekshiring.'
	return NextResponse.json({ band, explanation, tip })
}