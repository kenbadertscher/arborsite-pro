'use server'

import { prisma } from '@/lib/prisma'
import { sendEstimateNotification } from '@/lib/email'

export async function submitEstimateRequest(data: {
  name: string
  phone: string
  email: string
  service: string
  address: string
  city: string
  description: string
  urgency: string
}) {
  const estimate = await prisma.estimateRequest.create({ data })
  await sendEstimateNotification(data)
  return { success: true, id: estimate.id }
}
