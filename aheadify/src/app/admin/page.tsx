"use client"
import { useState } from 'react'

export default function AdminPage() {
	const [prompt, setPrompt] = useState('')
	const [category, setCategory] = useState('VOCABULARY')
	const [options, setOptions] = useState(['', '', '', ''])
	const [answerIndex, setAnswerIndex] = useState(0)
	const [saving, setSaving] = useState(false)
	const [ok, setOk] = useState(false)

	async function handleSave() {
		setSaving(true)
		setOk(false)
		await fetch('/api/admin/question', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ prompt, category, options: options.map((t) => ({ text: t })), answerIndex }),
		})
		setSaving(false)
		setOk(true)
		setPrompt('')
		setOptions(['', '', '', ''])
	}

	return (
		<div className="space-y-3">
			<h1 className="text-xl font-semibold">Admin — Savol qo'shish</h1>
			<div className="card grid gap-3">
				<label className="grid gap-1">
					<span className="text-sm text-gray-300">Kategoriya</span>
					<select className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value)}>
						<option>VOCABULARY</option>
						<option>GRAMMAR</option>
						<option>READING</option>
						<option>SPELLING</option>
						<option>TRANSLATION</option>
					</select>
				</label>
				<label className="grid gap-1">
					<span className="text-sm text-gray-300">Savol matni</span>
					<input className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
				</label>
				<div className="grid md:grid-cols-2 gap-2">
					{options.map((opt, i) => (
						<input key={i} className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" placeholder={`Variant ${i + 1}`} value={opt} onChange={(e) => setOptions(options.map((o, idx) => (idx === i ? e.target.value : o)))} />
					))}
				</div>
				<label className="grid gap-1">
					<span className="text-sm text-gray-300">To'g'ri javob indeksi (0-3)</span>
					<input type="number" min={0} max={3} className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" value={answerIndex} onChange={(e) => setAnswerIndex(parseInt(e.target.value || '0'))} />
				</label>
				<div className="flex justify-end">
					<button className="button-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saqlanmoqda...' : "Qo'shish"}</button>
				</div>
				{ok && <div className="text-success">Saqlandi!</div>}
			</div>
		</div>
	)
}