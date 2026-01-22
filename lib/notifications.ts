import { Resend } from 'resend'

let resend: Resend | null = null
let twilioClient: any = null

if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY)
}

if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  const twilio = require('twilio')
  twilioClient = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  )
}

export async function sendVerificationEmail(email: string, code: string) {
  if (!resend) {
    console.log(`[DEV] Verification code for ${email}: ${code}`)
    return
  }
  await resend.emails.send({
    from: process.env.EMAIL_FROM || 'noreply@pawsama.ph',
    to: email,
    subject: 'Verify your PawSama account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #F4A261;">🐾 PawSama</h1>
        <p>Your verification code is: <strong style="color: #E76F51; font-size: 24px;">${code}</strong></p>
        <p>This code will expire in 10 minutes.</p>
        <p>If you didn't request this code, please ignore this email.</p>
      </div>
    `,
  })
}

export async function sendVerificationSMS(phone: string, code: string) {
  if (!twilioClient) {
    console.log(`[DEV] SMS code for ${phone}: ${code}`)
    return
  }
  await twilioClient.messages.create({
    body: `Your PawSama verification code is: ${code}. Valid for 10 minutes.`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phone,
  })
}

export async function sendPetAlertEmail(
  email: string,
  petName: string,
  matchDetails: {
    distance: number
    location: string
    photo?: string
  }
) {
  if (!resend) {
    console.log(`[DEV] Alert email for ${email}: Match found for ${petName}`)
    return
  }
  await resend.emails.send({
    from: process.env.EMAIL_FROM || 'noreply@pawsama.ph',
    to: email,
    subject: `🔔 Possible match found for ${petName}!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #F4A261;">🐾 Possible Match Found!</h1>
        <p>We found a potential match for <strong>${petName}</strong>!</p>
        <p><strong>Location:</strong> ${matchDetails.location}</p>
        <p><strong>Distance:</strong> ${matchDetails.distance}km away</p>
        ${matchDetails.photo ? `<img src="${matchDetails.photo}" alt="Match photo" style="max-width: 100%;" />` : ''}
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/matches" style="background-color: #F4A261; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 20px;">View Match</a></p>
      </div>
    `,
  })
}

export async function sendPetAlertSMS(
  phone: string,
  petName: string,
  distance: number,
  location: string
) {
  if (!twilioClient) {
    console.log(`[DEV] Alert SMS for ${phone}: Match found for ${petName}`)
    return
  }
  await twilioClient.messages.create({
    body: `🐾 PawSama Alert: Possible match for ${petName} found ${distance}km away in ${location}. Check your dashboard: ${process.env.NEXT_PUBLIC_APP_URL}/dashboard/matches`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phone,
  })
}
