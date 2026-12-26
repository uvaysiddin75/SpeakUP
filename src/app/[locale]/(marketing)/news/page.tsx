import type { Metadata } from "next";
import { connection } from "next/server";
import { getLocale, setRequestLocale } from "next-intl/server";
import { PageBody, PageHead } from "@/components/site/page-head";
import { ReadAloud } from "@/components/site/read-aloud";
import { Button } from "@/components/ui/button";
import { say } from "@/data/study";
import type { Text } from "@/data/study/types";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/format";
import { getDailyNews, translateToUzbek, type Story } from "@/services/news-service";

const T = {
  title: ["World news", "Новости мира", "Dunyo yangiliklari"],
  lead: [
    "The main events of the last days. The page renews itself every day.",
    "Главные события последних дней. Страница обновляется сама каждый день.",
    "So‘nggi kunlarning asosiy voqealari. Sahifa har kuni o‘zi yangilanadi.",
  ],
  updated: ["Updated", "Обновлено", "Yangilandi"],
  more: ["Read more:", "Подробнее:", "Batafsil:"],
  english: ["News in English", "Новости на английском", "Yangiliklar ingliz tilida"],
  englishLead: [
    "Read, listen and repeat aloud.",
    "Прочитайте новость, послушайте её и повторите вслух.",
    "Yangilikni o‘qing, tinglang va ovoz chiqarib takrorlang.",
  ],
  events: ["On this day", "В этот день", "Shu kunda"],
  popular: ["What people read about today", "О чём читают сегодня", "Bugun nimalar o‘qilmoqda"],
  russian: [
    "",
    "",
    "Vikipediyada o‘zbekcha yangiliklar bo‘limi yo‘q, shuning uchun ular hozircha rus tilida.",
  ],
  translated: ["", "", "O‘zbekchaga sun’iy intellekt tarjima qilgan, xatolar bo‘lishi mumkin."],
  source: [
    "Source: Wikipedia, licence CC BY-SA 4.0. Volunteers write these texts; we only remove the formatting.",
    "Источник: Википедия, лицензия CC BY-SA 4.0. Тексты пишут волонтёры, мы только убираем оформление.",
    "Manba: Vikipediya, CC BY-SA 4.0 litsenziyasi. Matnlarni ko‘ngillilar yozadi, biz faqat bezaklarini olib tashlaymiz.",
  ],
  empty: [
    "The news did not load. Try again in a few minutes.",
    "Новости не загрузились. Откройте страницу ещё раз через несколько минут.",
    "Yangiliklar yuklanmadi. Bir necha daqiqadan keyin sahifani qayta oching.",
  ],
  meanwhile: ["Read a short text", "Почитать короткий текст", "Qisqa matn o‘qish"],
} satisfies Record<string, Text>;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: say(locale, T.title), description: say(locale, T.lead) };
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = (text: Text) => say(locale, text);

  // Built on each visit, so a feed that failed once is not kept. The feed itself is cached for an hour.
  await connection();
  const [english, russian] = await Promise.all([getDailyNews("en"), locale === "en" ? null : getDailyNews("ru")]);
  const news = russian ?? english;
  const stories = news?.stories ?? [];
  const uzbek = locale === "uz" ? await translateToUzbek(stories.map((story) => story.text)) : null;
  const shown = uzbek ? stories.map((story, index) => ({ ...story, text: uzbek[index]! })) : stories;
  const textLanguage = uzbek ? "uz" : news?.language;
  const [first, ...rest] = shown;

  return (
    <>
      <PageHead title={t(T.title)} lead={t(T.lead)}>
        {news ? (
          <p className="mt-5 text-sm text-white/70">
            {t(T.updated)} {formatDate(`${news.day}T12:00:00Z`, locale)}
          </p>
        ) : null}
      </PageHead>
      <PageBody>
        {!news || !first ? (
          <div className="space-y-5">
            <p className="text-lg">{t(T.empty)}</p>
            <Button asChild>
              <Link href="/reading">{t(T.meanwhile)}</Link>
            </Button>
          </div>
        ) : (
          <>
            <section lang={textLanguage}>
              {locale === "uz" ? (
                <p lang="uz" className="mb-6 text-sm text-muted-foreground">
                  {t(uzbek ? T.translated : T.russian)}
                </p>
              ) : null}
              <p className="max-w-3xl font-display text-2xl font-bold leading-snug sm:text-3xl">{first.text}</p>
              <More story={first} label={t(T.more)} />
              <ul className="mt-10 grid gap-x-12 gap-y-8 border-t border-border pt-8 md:grid-cols-2">
                {rest.map((story) => (
                  <li key={story.text}>
                    <p className="text-lg leading-relaxed">{story.text}</p>
                    <More story={story} label={t(T.more)} />
                  </li>
                ))}
              </ul>
            </section>

            {english && locale !== "en" ? (
              <section>
                <h2 className="font-display text-2xl font-bold">{t(T.english)}</h2>
                <p className="mt-2 text-muted-foreground">{t(T.englishLead)}</p>
                <ul className="mt-6 divide-y divide-border border-y border-border" lang="en">
                  {english.stories.map((story) => (
                    <li key={story.text} className="flex items-start gap-4 py-4">
                      <ReadAloud text={story.text} />
                      <p className="pt-2 leading-relaxed">{story.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {news.events.length ? (
              <section>
                <h2 className="font-display text-2xl font-bold">{t(T.events)}</h2>
                <dl className="mt-6 space-y-5" lang={news.language}>
                  {news.events.map((event) => (
                    <div key={`${event.year}${event.text}`} className="grid gap-1 sm:grid-cols-[5rem_1fr] sm:gap-6">
                      <dt className="font-display text-xl font-bold text-primary">{event.year}</dt>
                      <dd className="leading-relaxed">
                        {event.url ? (
                          <a href={event.url} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
                            {event.text}
                          </a>
                        ) : (
                          event.text
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {news.popular.length ? (
              <section>
                <h2 className="font-display text-2xl font-bold">{t(T.popular)}</h2>
                <ul className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2" lang={news.language}>
                  {news.popular.map((page) => (
                    <li key={page.url}>
                      <a href={page.url} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
                        {page.title}
                      </a>
                      {page.about ? <p className="text-sm text-muted-foreground">{page.about}</p> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <p className="text-sm text-muted-foreground">
              <a
                href={`https://${news.language}.wikipedia.org/`}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-foreground"
              >
                {t(T.source)}
              </a>
            </p>
          </>
        )}
      </PageBody>
    </>
  );
}

function More({ story, label }: { story: Story; label: string }) {
  if (story.links.length === 0) return null;
  return (
    <p className="mt-2 text-sm text-muted-foreground">
      {label}{" "}
      {story.links.map((link, index) => (
        <span key={link.url}>
          {index ? ", " : ""}
          <a href={link.url} target="_blank" rel="noreferrer" title={link.about} className="text-primary underline-offset-2 hover:underline">
            {link.title}
          </a>
        </span>
      ))}
    </p>
  );
}
