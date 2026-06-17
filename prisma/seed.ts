import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('demo123', 10)
  await prisma.user.upsert({
    where: { email: 'demo@canopytreeandlawn.com' },
    update: {},
    create: {
      email: 'demo@canopytreeandlawn.com',
      password,
      name: 'John Harrington',
      role: 'customer',
    },
  })
  console.log('Seed complete. Demo login: demo@canopytreeandlawn.com / demo123')
}

main().catch(console.error).finally(() => prisma.$disconnect())
