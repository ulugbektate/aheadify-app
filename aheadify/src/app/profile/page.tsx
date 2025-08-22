export default function ProfilePage() {
	return (
		<div className="space-y-4">
			<section className="card">
				<h2 className="text-xl font-semibold mb-2">Profil</h2>
				<form className="grid gap-3 md:grid-cols-2">
					<label className="grid gap-1">
						<span className="text-sm text-gray-300">Ism</span>
						<input className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" placeholder="Ismingiz" />
					</label>
					<label className="grid gap-1">
						<span className="text-sm text-gray-300">Email</span>
						<input className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" placeholder="email@example.com" />
					</label>
					<label className="grid gap-1">
						<span className="text-sm text-gray-300">Telegram</span>
						<input className="bg-[#111827] border border-[#1F2937] rounded-xl px-3 py-2" placeholder="@username" />
					</label>
					<div className="flex items-end">
						<button className="button-primary" type="button">Saqlash</button>
					</div>
				</form>
			</section>
			<section className="card flex items-center justify-between">
				<div>
					<div className="text-sm text-gray-300">XP</div>
					<div className="text-2xl font-semibold text-success">0</div>
				</div>
				<a href="/leaderboard" className="button-primary">Leaderboard</a>
			</section>
		</div>
	)
}