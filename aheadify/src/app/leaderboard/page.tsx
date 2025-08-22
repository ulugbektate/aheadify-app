async function getLeaderboard() {
	const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/users`, { cache: 'no-store' })
	const data = await res.json()
	return data.leaderboard as { id: string; name: string; xp: number; streakDays: number }[]
}

export default async function LeaderboardPage() {
	const leaderboard = await getLeaderboard()
	return (
		<div className="card">
			<h1 className="text-xl font-semibold mb-4">Leaderboard — Top 20</h1>
			<ul className="space-y-2">
				{leaderboard.map((u, idx) => (
					<li key={u.id} className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<span className="text-secondary">#{idx + 1}</span>
							<span className="font-medium">{u.name}</span>
						</div>
						<div className="text-success font-semibold">{u.xp} XP</div>
					</li>
				))}
			</ul>
		</div>
	)
}