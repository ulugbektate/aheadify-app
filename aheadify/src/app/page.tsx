export default function HomePage() {
	return (
		<div className="space-y-4">
			<section className="card">
				<h1 className="text-2xl font-semibold mb-2">Bugungi reja (30 kunlik)</h1>
				<p className="text-sm text-gray-300">Shaxsiy yo'l xaritasi. Har kuni 3 ta qisqa topshiriq.</p>
				<div className="mt-4 grid gap-2 md:grid-cols-3">
					<div className="card">
						<div className="font-medium">Quiz</div>
						<div className="text-sm text-gray-300">5 ta savol, 5 daqiqa</div>
					</div>
					<div className="card">
						<div className="font-medium">Yozma / Gapirish</div>
						<div className="text-sm text-gray-300">1 ta mini-topshiriq</div>
					</div>
					<div className="card">
						<div className="font-medium">Lug'at</div>
						<div className="text-sm text-gray-300">So'z ishlatish mashqi</div>
					</div>
				</div>
				<div className="mt-4 flex items-center justify-between">
					<div className="text-sm">Streak: <span className="text-success font-semibold">0 kun</span></div>
					<a href="/premium" className="button-primary">Shaxsiy reja olish</a>
				</div>
			</section>
		</div>
	)
}