import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { getLocale, setRequestLocale } from "next-intl/server";
import { PageBody, PageHead } from "@/components/site/page-head";
import { Button } from "@/components/ui/button";
import { TELEGRAM_PERSONAL } from "@/data/site/links";
import { say } from "@/data/study";
import type { Text } from "@/data/study/types";

const TITLE: Text = ["Questions and answers", "Вопросы и ответы", "Savol va javoblar"];
const LEAD: Text = [
  "How the site works, in short.",
  "Коротко о том, как работает сайт.",
  "Sayt qanday ishlashi haqida qisqacha.",
];
const ASK: Text = ["Ask in Telegram", "Спросить в Telegram", "Telegramda so‘rash"];

const QUESTIONS: [Text, Text][] = [
  [
    ["Is it free?", "Это бесплатно?", "Bu bepulmi?"],
    [
      "Yes. All lessons, tests and books on the site are free.",
      "Да. Все уроки, тесты и книги на сайте бесплатные.",
      "Ha. Saytdagi hamma darslar, testlar va kitoblar bepul.",
    ],
  ],
  [
    ["Where should I start?", "С чего начать?", "Nimadan boshlash kerak?"],
    [
      "For English, take the level test: it shows your level and opens it. For programming and mathematics, start with the first lesson of the course.",
      "По английскому пройдите проверку уровня: она определит ваш уровень и откроет его. По программированию и математике начните с первого урока курса.",
      "Ingliz tili bo‘yicha daraja testidan o‘ting: u darajangizni aniqlaydi va ochadi. Dasturlash va matematikada kursning birinchi darsidan boshlang.",
    ],
  ],
  [
    ["Why do I need an account?", "Зачем нужен аккаунт?", "Akkaunt nega kerak?"],
    [
      "To save your progress and continue on another device. The library, the news and the pages about the site open without it.",
      "Чтобы сохранять прогресс и продолжать на другом устройстве. Библиотека, новости и страницы о сайте открыты и без него.",
      "Natijani saqlash va boshqa qurilmada davom ettirish uchun. Kutubxona, yangiliklar va sayt haqidagi sahifalar akkauntsiz ham ochiq.",
    ],
  ],
  [
    ["The email code does not come. What do I do?", "Код не приходит на почту. Что делать?", "Pochtaga kod kelmayapti. Nima qilish kerak?"],
    [
      "Check the Spam folder and the spelling of the address. A minute later you can ask for a new code. Signing in with Google needs no code at all.",
      "Проверьте папку «Спам» и адрес: нет ли в нём ошибки. Через минуту можно запросить новый код. А для входа через Google код не нужен.",
      "«Spam» papkasini va manzilda xato yo‘qligini tekshiring. Bir daqiqadan keyin yangi kod so‘rash mumkin. Google orqali kirishda esa kod kerak emas.",
    ],
  ],
  [
    ["Who writes the lessons?", "Кто составляет уроки?", "Darslarni kim tuzadi?"],
    [
      "The lessons are prepared with the help of artificial intelligence, and the tasks with code are checked by a program. Mistakes are still possible. If you see one, write to me and I will fix it.",
      "Уроки подготовлены с помощью искусственного интеллекта, задания с кодом проверяет программа. Ошибки всё равно возможны. Если заметите, напишите мне, и я исправлю.",
      "Darslar sun’iy intellekt yordamida tayyorlangan, kodli topshiriqlarni dastur tekshiradi. Shunga qaramay xatolar bo‘lishi mumkin. Ko‘rsangiz, menga yozing, tuzataman.",
    ],
  ],
  [
    [
      "How does the site explain my answers?",
      "Как сайт объясняет мои ответы?",
      "Sayt javoblarimni qanday tushuntiradi?",
    ],
    [
      "After an answer you see why it is right or wrong. The explanation comes from the lesson or from artificial intelligence, and the label under it says which. Artificial intelligence sometimes makes mistakes, so compare it with the rule in the lesson.",
      "После ответа вы видите, почему он верный или неверный. Объяснение берётся из урока или его пишет искусственный интеллект, это указано в подписи. ИИ иногда ошибается, поэтому сверяйтесь с правилом в уроке.",
      "Javobdan keyin u nega to‘g‘ri yoki noto‘g‘ri ekanini ko‘rasiz. Tushuntirish darsdan olinadi yoki uni sun’iy intellekt yozadi, bu ostida ko‘rsatiladi. Sun’iy intellekt ba’zan xato qiladi, shuning uchun darsdagi qoida bilan solishtiring.",
    ],
  ],
  [
    ["Do you give a certificate?", "Вы выдаёте сертификат?", "Sertifikat berasizmi?"],
    [
      "Yes, a SpeakUp certificate with your name: finish every lesson of a course or pass the final test of a level. It is not a state document. An official one is given only by exam centres.",
      "Да, сертификат SpeakUp с вашим именем: пройдите все уроки курса или сдайте итоговый тест уровня. Это не государственный документ. Официальный сертификат выдают только экзаменационные центры.",
      "Ha, ismingiz yozilgan SpeakUp sertifikatini: kursning barcha darslarini o‘ting yoki darajaning yakuniy testini topshiring. Bu davlat hujjati emas. Rasmiy sertifikatni faqat imtihon markazlari beradi.",
    ],
  ],
  [
    ["How do I delete my account?", "Как удалить аккаунт?", "Akkauntni qanday o‘chirish mumkin?"],
    [
      "Write to us from the email address of your account. The address is on the privacy page. We will delete the account and all progress.",
      "Напишите нам с почты вашего аккаунта, адрес указан на странице конфиденциальности. Мы удалим аккаунт и весь прогресс.",
      "Akkauntingiz pochtasidan bizga yozing, manzil maxfiylik sahifasida ko‘rsatilgan. Akkaunt va barcha natijalarni o‘chiramiz.",
    ],
  ],
];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: say(locale, TITLE), description: say(locale, LEAD) };
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <PageHead title={say(locale, TITLE)} lead={say(locale, LEAD)} />
      <PageBody>
        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {QUESTIONS.map(([question, answer]) => (
            <details key={question[0]} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {say(locale, question)}
                <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-6 pr-9 leading-relaxed text-muted-foreground">{say(locale, answer)}</p>
            </details>
          ))}
        </div>
        <Button asChild size="lg">
          <a href={TELEGRAM_PERSONAL} target="_blank" rel="noreferrer">
            {say(locale, ASK)}
          </a>
        </Button>
      </PageBody>
    </>
  );
}
