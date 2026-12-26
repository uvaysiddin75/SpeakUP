import type { Metadata } from "next";
import { Heart, Megaphone, Send } from "lucide-react";
import { getLocale, setRequestLocale } from "next-intl/server";
import { PageBody, PageHead } from "@/components/site/page-head";
import { Button } from "@/components/ui/button";
import { TELEGRAM_CHANNEL, TELEGRAM_PERSONAL } from "@/data/site/links";
import { say } from "@/data/study";
import type { Text } from "@/data/study/types";
import { Link } from "@/i18n/navigation";

const T = {
  title: ["About me", "Обо мне", "Men haqimda"],
  lead: [
    "My name is Uvaysiddin. I am from Uzbekistan, and I started SpeakUp.",
    "Меня зовут Увайсиддин. Я из Узбекистана, и я основал SpeakUp.",
    "Ismim Uvaysiddin. Men O‘zbekistondanman va SpeakUp asoschisiman.",
  ],
  storyTitle: ["Why I made this site", "Зачем я сделал этот сайт", "Bu saytni nega yaratdim"],
  story1: [
    "I wanted one place where you can start English, programming and mathematics from the very first step, and where the rules are explained in the language you think in.",
    "Мне хотелось, чтобы было одно место, где английский, программирование и математику можно начать с самого первого шага, а правила объяснялись на том языке, на котором вы думаете.",
    "Ingliz tili, dasturlash va matematikani eng birinchi qadamdan boshlash mumkin bo‘lgan, qoidalar esa siz o‘ylaydigan tilda tushuntiriladigan bitta joy bo‘lishini istadim.",
  ],
  story2: [
    "That is why every lesson here is in Russian, Uzbek and English, and all lessons are free. I keep adding new topics and fix the mistakes that learners write to me about.",
    "Поэтому каждый урок здесь есть на русском, узбекском и английском, и все уроки бесплатные. Я добавляю новые темы и исправляю ошибки, о которых мне пишут ученики.",
    "Shuning uchun bu yerdagi har bir dars rus, o‘zbek va ingliz tillarida, hamma darslar bepul. Men yangi mavzular qo‘shib boraman va o‘quvchilar yozgan xatolarni tuzataman.",
  ],
  contactTitle: ["Contacts and support", "Связь и поддержка", "Aloqa va qo‘llab-quvvatlash"],
  personal: ["My Telegram", "Мой Telegram", "Mening Telegramim"],
  personalText: [
    "Write about a mistake, an idea or a question about the site.",
    "Напишите об ошибке, идее или вопросе по сайту.",
    "Xato, taklif yoki sayt bo‘yicha savolingizni yozing.",
  ],
  write: ["Write to me", "Написать мне", "Menga yozish"],
  channel: ["My channel", "Мой канал", "Mening kanalim"],
  channelText: [
    "News about my projects. Please subscribe.",
    "Новости моих проектов. Подписывайтесь.",
    "Loyihalarim yangiliklari. Obuna bo‘ling.",
  ],
  open: ["Open the channel", "Открыть канал", "Kanalni ochish"],
  support: ["Support the project", "Поддержать проект", "Loyihani qo‘llab-quvvatlash"],
  supportText: [
    "The site is free. If it helps you, you can support its development: write to me in Telegram.",
    "Сайт бесплатный. Если он вам помогает, вы можете поддержать его развитие: напишите мне в Telegram.",
    "Sayt bepul. Agar u sizga yordam berayotgan bo‘lsa, rivojlanishini qo‘llab-quvvatlashingiz mumkin: Telegramda menga yozing.",
  ],
  supportButton: ["Support", "Поддержать", "Qo‘llab-quvvatlash"],
  whyLink: ["Why learn here", "Почему стоит учиться у нас", "Nega aynan bizda o‘qish kerak"],
} satisfies Record<string, Text>;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: say(locale, T.title), description: say(locale, T.lead) };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = (text: Text) => say(locale, text);

  return (
    <>
      <PageHead title={t(T.title)} lead={t(T.lead)}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="accent">
            <a href={TELEGRAM_PERSONAL} target="_blank" rel="noreferrer">
              <Heart className="h-5 w-5" aria-hidden />
              {t(T.supportButton)}
            </a>
          </Button>
          <Button asChild size="lg" className="border border-white/40 bg-transparent text-white hover:bg-white/10">
            <Link href="/why">{t(T.whyLink)}</Link>
          </Button>
        </div>
      </PageHead>
      <PageBody>
        <section className="max-w-3xl space-y-4 text-lg leading-relaxed">
          <h2 className="font-display text-2xl font-bold">{t(T.storyTitle)}</h2>
          <p>{t(T.story1)}</p>
          <p>{t(T.story2)}</p>
        </section>

        <section id="contacts" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-bold">{t(T.contactTitle)}</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            <Row icon={Send} title={t(T.personal)} text={t(T.personalText)} href={TELEGRAM_PERSONAL} action={t(T.write)} />
            <Row icon={Megaphone} title={t(T.channel)} text={t(T.channelText)} href={TELEGRAM_CHANNEL} action={t(T.open)} />
            <Row icon={Heart} title={t(T.support)} text={t(T.supportText)} href={TELEGRAM_PERSONAL} action={t(T.supportButton)} />
          </ul>
        </section>
      </PageBody>
    </>
  );
}

function Row({
  icon: Icon,
  title,
  text,
  href,
  action,
}: {
  icon: typeof Send;
  title: string;
  text: string;
  href: string;
  action: string;
}) {
  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-4 py-6">
      <Icon className="h-7 w-7 shrink-0 text-primary" aria-hidden />
      <div className="min-w-0 flex-[1_1_16rem]">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-muted-foreground">{text}</p>
      </div>
      <Button asChild variant="outline">
        <a href={href} target="_blank" rel="noreferrer">
          {action}
        </a>
      </Button>
    </li>
  );
}
