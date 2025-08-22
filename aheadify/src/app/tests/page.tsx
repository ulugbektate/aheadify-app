const categories = ['Vocabulary', 'Grammar', 'Reading', 'Spelling', 'Translation']

export default function TestsPage() {
	return (
		<div className="space-y-3">
			<h1 className="text-xl font-semibold">Bo'lim testlari</h1>
			<div className="grid md:grid-cols-3 gap-3">
				{categories.map((c) => (
					<a key={c} href={`/tests/${c.toLowerCase()}`} className="card hover:shadow-glow transition">
						<div className="font-medium">{c}</div>
						<div className="text-sm text-gray-300">20 ta savol banki</div>
					</a>
				))}
			</div>
		</div>
	)
}