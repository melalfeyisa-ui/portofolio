import ContactEmail from "@/email"
import { render } from "@react-email/render"
import { NextRequest } from "next/server"
import nodemailer from "nodemailer"
import Mail from "nodemailer/lib/mailer"
import { ReactElement } from "react"

export async function POST(req: NextRequest) {
  const body = await req.json()

  const { name, email, message, subject } = body

  const smtpUser = process.env.NEXT_PUBLIC_EMAIL
  const smtpPass = process.env.EMAIL_PASSWORD

  if (!smtpUser || !smtpPass) {
    console.error(
      "Email credentials are missing. Please set NEXT_PUBLIC_EMAIL and NEXT_PUBLIC_PASSWORD."
    )
    return new Response("Server email credentials are not configured.", {
      status: 500,
    })
  }

  const recipientEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? smtpUser ?? "melalfeyisa00@gmail.com"

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  const emailHtml = render(
    ContactEmail({ email, name, subject, message }) as ReactElement
  )

  const mailOptions: Mail.Options = {
    from: smtpUser,
    to: recipientEmail,
    subject: subject,
    replyTo: email,
    html: emailHtml,
  }

  const sendMailPromise = () =>
    new Promise<string>((resolve, reject) => {
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          reject(error)
        } else {
          resolve(info.response)
        }
      })
    })

  try {
    await sendMailPromise()
    return new Response("Email sent", { status: 200 })
  } catch (error) {
    console.error(error)
    return new Response("Error sending email", { status: 500 })
  }
}
