import nodemailer from "nodemailer";
import type { Locale } from "@/i18n/routing";

/** Email sign-up and password reset are offered only when SMTP is configured. */
export function isEmailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS && process.env.AUTH_SECRET);
}

const TEXT: Record<Locale, { subject: (code: string) => string; body: (code: string) => string }> = {
  en: {
    subject: (code) => `${code} is your SpeakUp code`,
    body: (code) =>
      `Your code: ${code}\n\nIt works for 30 minutes. Do not share it with anyone.\nIf you did not ask for it, ignore this email.`,
  },
  ru: {
    subject: (code) => `${code}: ваш код SpeakUp`,
    body: (code) =>
      `Ваш код: ${code}\n\nОн действует 30 минут. Никому его не сообщайте.\nЕсли вы не запрашивали код, просто не отвечайте на это письмо.`,
  },
  uz: {
    subject: (code) => `${code}: SpeakUp kodingiz`,
    body: (code) =>
      `Kodingiz: ${code}\n\nU 30 daqiqa amal qiladi. Uni hech kimga aytmang.\nAgar kodni siz so‘ramagan bo‘lsangiz, bu xatga e’tibor bermang.`,
  },
};

function connect() {
  const port = Number(process.env.SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

const sender = () => `SpeakUp <${process.env.EMAIL_FROM ?? process.env.SMTP_USER}>`;

export type Letter = { to: string; subject: string; text: string; stopUrl: string };

/** Sends letters one after another and stops when the time is over. Says for each one whether it has left. */
export async function sendLetters(letters: Letter[], deadline: number) {
  const transport = connect();
  const sent: boolean[] = [];
  for (const { to, subject, text, stopUrl } of letters) {
    if (Date.now() > deadline) break;
    try {
      await transport.sendMail({
        from: sender(),
        to,
        subject,
        text,
        // Mail programs show their own unsubscribe button from these two lines.
        headers: { "List-Unsubscribe": `<${stopUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      sent.push(true);
    } catch (error) {
      console.error("letter:", error instanceof Error ? error.message.slice(0, 200) : "failed");
      sent.push(false);
    }
  }
  transport.close();
  return sent;
}

export async function sendCodeEmail(to: string, code: string, locale: Locale) {
  await connect().sendMail({
    from: sender(),
    to,
    // The code in the subject keeps Gmail from hiding the letter inside an older conversation.
    subject: TEXT[locale].subject(code),
    text: TEXT[locale].body(code),
  });
}
