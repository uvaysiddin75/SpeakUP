import type { Metadata } from "next";
import { getLocale, setRequestLocale } from "next-intl/server";
import { PageBody, PageHead } from "@/components/site/page-head";
import { Button } from "@/components/ui/button";
import { LESSON_COUNT } from "@/data/grammar";
import { COURSES, lessonsOf, say } from "@/data/study";
import type { Text } from "@/data/study/types";
import { WRITING_TASKS } from "@/data/writing";
import { Link } from "@/i18n/navigation";

const T = {
  title: ["Why learn with SpeakUp", "Почему стоит учиться в SpeakUp", "Nega aynan SpeakUp’da o‘qish kerak"],
  lead: [
    "What you get here, what the site cannot do, and why it is worth learning at all.",
    "Что вы здесь получите, чего сайт не умеет и зачем вообще учиться.",
    "Bu yerda nimaga ega bo‘lasiz, sayt nimalarni qila olmaydi va umuman nega o‘qish kerak.",
  ],
  hereTitle: ["Why here", "Почему именно здесь", "Nega aynan shu yerda"],
  lifeTitle: ["Why learn at all", "Зачем вообще учиться", "Umuman nega o‘qish kerak"],
  honestTitle: ["What the site does not replace", "Чего сайт не заменит", "Sayt nimaning o‘rnini bosmaydi"],
  start: ["Check my level", "Проверить свой уровень", "Darajamni tekshirish"],
  subjects: ["Choose a subject", "Выбрать предмет", "Fan tanlash"],
} satisfies Record<string, Text>;

const studyLessons = COURSES.reduce((sum, course) => sum + lessonsOf(course).length, 0);

const HERE: [Text, Text][] = [
  [
    ["Explained in your language", "Объясняем на вашем языке", "Tushuntirish o‘z tilingizda"],
    [
      "Every rule is in Russian, Uzbek and English. Switch the language at any moment, the lesson stays the same.",
      "Каждое правило есть на русском, узбекском и английском. Язык можно сменить в любой момент, урок останется тем же.",
      "Har bir qoida rus, o‘zbek va ingliz tillarida bor. Tilni istalgan payt almashtirsangiz, dars o‘sha-o‘sha qoladi.",
    ],
  ],
  [
    ["Enough lessons for months", "Уроков хватит на месяцы", "Darslar bir necha oyga yetadi"],
    [
      `${LESSON_COUNT} grammar lessons from A1 to C2, ${WRITING_TASKS.length} writing tasks and ${studyLessons} lessons in programming, mathematics and security.`,
      `Уроков грамматики от A1 до C2: ${LESSON_COUNT}. Заданий по письму: ${WRITING_TASKS.length}. Уроков программирования, математики и безопасности: ${studyLessons}.`,
      `A1 dan C2 gacha ${LESSON_COUNT} ta grammatika darsi, ${WRITING_TASKS.length} ta yozma topshiriq, dasturlash, matematika va xavfsizlik bo‘yicha ${studyLessons} ta dars.`,
    ],
  ],
  [
    ["You do, not just read", "Вы делаете, а не только читаете", "Siz shunchaki o‘qimaysiz, bajarasiz"],
    [
      "Code runs right on the page, answers are checked at once, and the site explains why an answer is right or wrong.",
      "Код запускается прямо на странице, ответы проверяются сразу, и сайт объясняет, почему ответ верный или неверный.",
      "Kod sahifaning o‘zida ishlaydi, javoblar darhol tekshiriladi va sayt javob nega to‘g‘ri yoki noto‘g‘ri ekanini tushuntiradi.",
    ],
  ],
  [
    ["Free, from the first step", "Бесплатно и с нуля", "Bepul va noldan"],
    [
      "All lessons are free. There are no ads. You need only a phone or a computer with a browser.",
      "Все уроки бесплатные, рекламы нет. Нужен только телефон или компьютер с браузером.",
      "Hamma darslar bepul, reklama yo‘q. Faqat brauzeri bor telefon yoki kompyuter kerak.",
    ],
  ],
  [
    ["Your progress is saved", "Прогресс сохраняется", "Natijangiz saqlanadi"],
    [
      "Start on the phone, continue on the computer. The level test shows where to begin.",
      "Начните на телефоне, продолжите на компьютере. А тест на уровень подскажет, с чего начать.",
      "Telefonda boshlang, kompyuterda davom eting. Daraja testi esa nimadan boshlashni aytadi.",
    ],
  ],
];

const LIFE: [Text, Text][] = [
  [
    ["English opens the original", "Английский открывает оригиналы", "Ingliz tili asl manbalarni ochadi"],
    [
      "Textbooks, documentation, university courses and films often appear in English first, and many are never translated.",
      "Учебники, документация, курсы университетов и фильмы часто выходят сначала на английском, а многое так и не переводят.",
      "Darsliklar, hujjatlar, universitet kurslari va filmlar ko‘pincha avval ingliz tilida chiqadi, ko‘plari esa umuman tarjima qilinmaydi.",
    ],
  ],
  [
    ["Programming teaches you to build", "Программирование учит создавать", "Dasturlash yaratishni o‘rgatadi"],
    [
      "You stop being only a user: you can make a site for a shop, count something boring in a second, or check an idea in one evening.",
      "Вы перестаёте быть только пользователем: можете сделать сайт для магазина, за секунду посчитать скучное и проверить идею за вечер.",
      "Siz endi shunchaki foydalanuvchi emassiz: do‘kon uchun sayt qilasiz, zerikarli hisobni bir soniyada bajarasiz, g‘oyani bir kechada sinab ko‘rasiz.",
    ],
  ],
  [
    ["Mathematics teaches you to think in steps", "Математика учит думать по шагам", "Matematika qadamma-qadam o‘ylashni o‘rgatadi"],
    [
      "A discount, a loan, a chance to win: numbers are easier to trust when you can check them yourself.",
      "Скидка, кредит, шанс выиграть: цифрам легче верить, когда вы умеете проверить их сами.",
      "Chegirma, kredit, yutish ehtimoli: raqamlarni o‘zingiz tekshira olsangiz, ularga ishonish osonroq.",
    ],
  ],
  [
    ["Small steps add up", "Маленькие шаги складываются", "Kichik qadamlar yig‘iladi"],
    [
      "Fifteen minutes a day is about ninety hours a year. That is more useful than one long evening once a month.",
      "Пятнадцать минут в день за год дают около девяноста часов. Это полезнее, чем один длинный вечер раз в месяц.",
      "Kuniga o‘n besh daqiqa bir yilda to‘qson soatga yaqin bo‘ladi. Bu oyda bir marta uzoq o‘tirishdan foydaliroq.",
    ],
  ],
];

const HONEST: Text = [
  "SpeakUp does not give a state certificate and does not replace a live teacher or conversation with people. Use it every day, and speak with someone at least once a week.",
  "SpeakUp не выдаёт государственный сертификат и не заменяет живого учителя и разговор с людьми. Занимайтесь здесь каждый день, а хотя бы раз в неделю говорите с кем-нибудь вживую.",
  "SpeakUp davlat sertifikatini bermaydi, jonli o‘qituvchi va odamlar bilan suhbatning o‘rnini bosmaydi. Bu yerda har kuni shug‘ullaning, haftada kamida bir marta esa kim bilandir jonli gaplashing.",
];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: say(locale, T.title), description: say(locale, T.lead) };
}

export default async function WhyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = (text: Text) => say(locale, text);

  return (
    <>
      <PageHead title={t(T.title)} lead={t(T.lead)}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="accent">
            <Link href="/placement">{t(T.start)}</Link>
          </Button>
          <Button asChild size="lg" className="border border-white/40 bg-transparent text-white hover:bg-white/10">
            <Link href="/study">{t(T.subjects)}</Link>
          </Button>
        </div>
      </PageHead>
      <PageBody>
        <Reasons title={t(T.hereTitle)} rows={HERE} t={t} />
        <Reasons title={t(T.lifeTitle)} rows={LIFE} t={t} />
        <section className="rounded-3xl bg-accent p-7 text-accent-foreground sm:p-10">
          <h2 className="font-display text-2xl font-bold">{t(T.honestTitle)}</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">{t(HONEST)}</p>
        </section>
      </PageBody>
    </>
  );
}

function Reasons({ title, rows, t }: { title: string; rows: [Text, Text][]; t: (text: Text) => string }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
      <dl className="mt-6 divide-y divide-border border-y border-border">
        {rows.map(([head, body]) => (
          <div key={head[0]} className="grid gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-10">
            <dt className="text-lg font-bold">{t(head)}</dt>
            <dd className="leading-relaxed text-muted-foreground">{t(body)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
