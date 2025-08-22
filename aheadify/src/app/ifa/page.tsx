"use client"
import { useState } from 'react'

export default function IFAPage() {
	const [text, setText] = useState('')
	const [result, setResult] = useState<{ band: number; explanation: string; tip: string } | null>(null)
	const [loading, setLoading] = useState(false)

	async function handleSubmit() {
		setLoading(true)
		setResult(null)
		const res = await fetch('/api/feedback', { method: 'POST', body: JSON.stringify({ text }) })
		const data = await res.json()
		setResult(data)
		setLoading(false)
	}

	return (
		<div className="space-y-3">
			<div className="card">
				<h1 className="text-xl font-semibold mb-3">IFA — Interactive Feedback AI</h1>
				<textarea className="w-full bg-[#111827] border border-[#1F2937] rounded-xl p-3" rows={6} placeholder="Yozing yoki gapiring (matn sifatida yozing)" value={text} onChange={(e) => setText(e.target.value)} />
				<div className="mt-3 flex justify-end">
					<button className="button-primary" onClick={handleSubmit} disabled={loading}>{loading ? 'Baholanmoqda...' : 'Baholash'}</button>
				</div>
			</div>
			{result && (
				<div className="card">
					<div className="text-sm">Band: <span className="font-semibold text-success">{result.band}</span></div>
					<div className="text-sm text-gray-300">{result.explanation}</div>
					<div className="mt-2 text-sm">Maslahat: <span className="text-secondary">{result.tip}</span></div>
				</div>
			)}
		</div>
	)
}