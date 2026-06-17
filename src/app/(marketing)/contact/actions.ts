'use server'

import { prisma } from '@/lib/prisma'
import { sendLeadNotification } from '@/lib/email'

export async function submitContactForm(formData: {
  name: string
  phone: string
  email: string
  service: string
  message: string
  consent: boolean
}) {
  const lead = await prisma.lead.create({
    data: {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      service: formData.service || null,
      message: formData.message || null,
      consent: formData.consent,
    },
  })

  await sendLeadNotification({
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    service: formData.service,
    message: formData.message,
  })

  return { success: true, id: lead.id }
}
