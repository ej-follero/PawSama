import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import Email from "next-auth/providers/email"
import Credentials from "next-auth/providers/credentials"
import { prisma } from "./prisma"
import { sendVerificationEmail, sendVerificationSMS } from "./notifications"
import { normalizePhilippinePhone } from "./phone"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    Email({
      server: {
        host: process.env.EMAIL_SERVER_HOST || "smtp.resend.com",
        port: process.env.EMAIL_SERVER_PORT ? parseInt(process.env.EMAIL_SERVER_PORT) : 465,
        auth: {
          user: process.env.EMAIL_SERVER_USER || "resend",
          pass: process.env.EMAIL_SERVER_PASSWORD || process.env.RESEND_API_KEY,
        },
      },
      from: process.env.EMAIL_FROM || "noreply@pawsama.ph",
    }),
    Credentials({
      name: "Phone",
      credentials: {
        phone: { label: "Phone", type: "text" },
        code: { label: "Verification Code", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.phone || !credentials?.code) {
          return null
        }

        let normalizedPhone: string
        try {
          normalizedPhone = normalizePhilippinePhone(credentials.phone as string)
        } catch (error) {
          return null
        }
        
        // Verify SMS code
        const verificationToken = await prisma.verificationToken.findFirst({
          where: {
            identifier: normalizedPhone,
            token: credentials.code as string,
            expires: {
              gt: new Date(), // Token must not be expired
            },
          },
          include: {
            user: true,
          },
        })

        if (!verificationToken || !verificationToken.user) {
          return null
        }

        // Mark phone as verified if not already verified
        if (!verificationToken.user.phoneVerified) {
          await prisma.user.update({
            where: { id: verificationToken.user.id },
            data: {
              phoneVerified: true,
              phoneVerifiedAt: new Date(),
            },
          })
        }

        // Delete the used verification token
        await prisma.verificationToken.delete({
          where: { id: verificationToken.id },
        }).catch(() => {
          // Ignore errors if token was already deleted
        })

        return {
          id: verificationToken.user.id,
          email: verificationToken.user.email,
          phone: verificationToken.user.phone,
          name: verificationToken.user.name,
        }
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
        const dbUser = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { phone: true, phoneVerified: true },
        })
        session.user.phone = dbUser?.phone || null
        session.user.phoneVerified = dbUser?.phoneVerified || false
      }
      return session
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id
      }
      return token
    },
  },
  pages: {
    signIn: '/login-phone',
  },
  session: {
    strategy: "jwt",
  },
})
