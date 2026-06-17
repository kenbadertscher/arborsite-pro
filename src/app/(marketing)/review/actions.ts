'use server'
import { prisma } from '@/lib/prisma'

export async function logReviewClick(requestId: string | null, platform: string) {
  if (requestId) {
    await prisma.reviewRequest.update({
      where: { id: requestId },
      data: { clickedAt: new Date(), platform },
    }).catch(() => {}) // ignore if not found
  }
}

export async function createReviewRequest(data: {
  customerName: string
  customerEmail?: string
  customerPhone?: string
}) {
  return prisma.reviewRequest.create({ data })
}
