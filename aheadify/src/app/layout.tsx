export const metadata = {
	title: "Aheadify | One's English",
	description: 'Personalized 30-day exam prep roadmap',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en" className="dark">
			<body className="min-h-screen flex flex-col bg-background">
				<header className="sticky top-0 z-20 border-b border-[#1F2937] bg-[#0D1117]/80 backdrop-blur">
					<div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
						<div className="text-xl font-semibold">One’s English / Aheadify</div>
						<button className="button-primary text-sm">AI Assistant</button>
					</div>
				</header>
				<main className="flex-1 mx-auto w-full max-w-4xl px-4 py-6">{children}</main>
				<nav className="sticky bottom-0 z-20 border-t border-[#1F2937] bg-[#0D1117]/80 backdrop-blur">
					<div className="mx-auto max-w-4xl px-4 py-3 grid grid-cols-4 gap-2 text-center text-sm">
						<a href="/" className="button-primary">Bosh sahifa</a>
						<a href="/ifa" className="button-primary">IFA</a>
						<a href="/tests" className="button-primary">Tests</a>
						<a href="/profile" className="button-primary">Profile</a>
					</div>
				</nav>
			</body>
		</html>
	)
}