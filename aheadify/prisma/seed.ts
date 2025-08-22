import { PrismaClient, Category } from '@prisma/client'

const prisma = new PrismaClient()

const categories: Category[] = [
	Category.VOCABULARY,
	Category.GRAMMAR,
	Category.READING,
	Category.SPELLING,
	Category.TRANSLATION,
]

async function main() {
	// default group for accountability
	await prisma.group.upsert({
		where: { id: 'default' },
		update: {},
		create: { id: 'default', name: 'Aheadify Group A', telegramLink: 'https://t.me/onesenglish' },
	})

	for (const category of categories) {
		for (let i = 1; i <= 20; i++) {
			await prisma.question.create({
				data: {
					category,
					prompt: `${category} sample question ${i}`,
					options: [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }],
					answerIndex: Math.floor(Math.random() * 4),
					difficulty: 1,
				},
			})
		}
	}
}

main()
	.catch((e) => {
		console.error(e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})