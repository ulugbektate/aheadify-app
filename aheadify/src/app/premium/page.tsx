export default function PremiumPage() {
	const url = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL || '#'
	return (
		<div className="card">
			<h1 className="text-xl font-semibold mb-2">Shaxsiy reja (Premium)</h1>
			<p className="text-sm text-gray-300 mb-4">To'lovdan so'ng Telegram kanal havolasi yuboriladi.</p>
			<a className="button-primary" href={url} target="_blank" rel="noreferrer">To'lov sahifasiga o'tish</a>
		</div>
	)
}