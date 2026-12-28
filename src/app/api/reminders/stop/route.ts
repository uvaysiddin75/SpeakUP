import { isStopKey, stopReminders } from "@/services/reminder-service";

export const runtime = "nodejs";

const WORDS = {
  en: ["Switch off SpeakUp reminders?", "Switch off", "Reminders are off. You can switch them on again in the settings.", "This link does not work. Switch reminders off in the settings."],
  ru: ["Отключить напоминания SpeakUp?", "Отключить", "Напоминания отключены. Включить их снова можно в настройках.", "Эта ссылка не работает. Отключите напоминания в настройках."],
  uz: ["SpeakUp eslatmalari o‘chirilsinmi?", "O‘chirish", "Eslatmalar o‘chirildi. Ularni sozlamalarda yana yoqish mumkin.", "Bu havola ishlamaydi. Eslatmalarni sozlamalarda o‘chiring."],
} as const;

function read(request: Request) {
  const { searchParams } = new URL(request.url);
  const user = searchParams.get("u") ?? "";
  const given = searchParams.get("l");
  const language = given === "en" || given === "uz" ? given : "ru";
  return { user, language, valid: isStopKey(user, searchParams.get("k") ?? "") } as const;
}

const page = (language: string, title: string, button?: string) =>
  new Response(
    `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>SpeakUp</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#2a1433;color:#fff;font:1.1rem/1.5 system-ui,sans-serif}main{max-width:26rem;padding:2rem}h1{font-size:1.5rem;line-height:1.3}button{font:inherit;font-weight:600;border:0;border-radius:99px;padding:.7rem 1.5rem;background:#ff9c55;color:#3a1700;cursor:pointer}a{color:#ffb98a}</style></head><body><main><h1>${title}</h1>${button ? `<form method="post"><button>${button}</button></form>` : `<p><a href="/${language}/settings">SpeakUp</a></p>`}</main></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } },
  );

/** Only asks: mail programs open links by themselves to check them. */
export async function GET(request: Request) {
  const { language, valid } = read(request);
  const [question, button, , broken] = WORDS[language];
  return valid ? page(language, question, button) : page(language, broken);
}

/** The button on the page above, and the unsubscribe button of the mail program. */
export async function POST(request: Request) {
  const { user, language, valid } = read(request);
  if (valid) await stopReminders(user);
  return page(language, WORDS[language][valid ? 2 : 3]);
}
