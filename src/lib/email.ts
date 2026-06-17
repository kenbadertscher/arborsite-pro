import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const notificationEmail = process.env.NOTIFICATION_EMAIL ?? 'info@canopytreeandlawn.com'

export async function sendLeadNotification(data: {
  name: string
  phone: string
  email: string
  service?: string
  message?: string
}) {
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 're_your_api_key_here') {
    console.log('[Email skipped - no API key] Lead notification:', data)
    return
  }
  await resend.emails.send({
    from: 'ArborSite <notifications@canopytreeandlawn.com>',
    to: notificationEmail,
    subject: `New Lead: ${data.name} — ${data.service ?? 'General Inquiry'}`,
    html: `<h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Service:</strong> ${data.service ?? 'Not specified'}</p>
      <p><strong>Message:</strong> ${data.message ?? 'None'}</p>`,
  })
}

export async function sendEstimateNotification(data: {
  name: string
  phone: string
  email: string
  service: string
  address: string
  city: string
  description?: string
  urgency: string
}) {
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 're_your_api_key_here') {
    console.log('[Email skipped - no API key] Estimate notification:', data)
    return
  }
  await resend.emails.send({
    from: 'ArborSite <notifications@canopytreeandlawn.com>',
    to: notificationEmail,
    subject: `New Estimate Request: ${data.name} — ${data.service}`,
    html: `<h2>New Estimate Request</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Service:</strong> ${data.service}</p>
      <p><strong>Address:</strong> ${data.address}, ${data.city}</p>
      <p><strong>Urgency:</strong> ${data.urgency}</p>
      <p><strong>Description:</strong> ${data.description ?? 'None'}</p>`,
  })
}
