import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const CONTACT = "uvaysiddin75@gmail.com";

const TEXT: Record<Locale, { title: string; updated: string; sections: [string, string][] }> = {
  ru: {
    title: "Политика конфиденциальности",
    updated: "Обновлено 26 декабря 2026 года",
    sections: [
      ["Какие данные мы храним", "Имя, почту и фото профиля из аккаунта Google или GitHub, если вы входите через них. При входе по почте: адрес, имя и пароль в хешированном виде, сам пароль мы не видим. Ещё мы храним прогресс: уроки, ответы в тестах, выученные слова и дни занятий."],
      ["Зачем они нужны", "Чтобы вы могли войти, сохранять прогресс и получать коды на почту. Мы не продаём данные, не показываем рекламу и не используем данные Google для других целей."],
      ["Кто помогает нам работать", "Сайт размещён на Vercel, данные лежат в облачной базе данных, вход обеспечивают Google и GitHub, письма с кодами отправляет почтовый сервис. Когда вы нажимаете «Проверить текст», ваш текст без имени и почты отправляется сервису искусственного интеллекта (Groq) или LanguageTool. Не пишите в заданиях личные данные. Администратор сайта видит имя, почту и прогресс пользователей."],
      ["Файлы cookie", "Мы используем только cookie, которые нужны для входа и настроек. Прогресс игры «Задание дня» хранится в вашем браузере."],
      ["Дети", "Если вам меньше 13 лет, аккаунт должен создать родитель или законный представитель."],
      ["Удаление данных", "Напишите нам с почты вашего аккаунта, и мы удалим аккаунт и прогресс."],
      ["Связь", "По всем вопросам пишите на адрес:"],
    ],
  },
  uz: {
    title: "Maxfiylik siyosati",
    updated: "2026-yil 26-dekabrda yangilangan",
    sections: [
      ["Qanday ma’lumotlarni saqlaymiz", "Google yoki GitHub orqali kirsangiz, ulardagi ism, pochta va profil rasmini. Pochta orqali kirsangiz: manzil, ism va xeshlangan parol, parolning o‘zini biz ko‘rmaymiz. Shuningdek natijalaringizni saqlaymiz: darslar, test javoblari, o‘rganilgan so‘zlar va mashg‘ulot kunlari."],
      ["Ular nima uchun kerak", "Kirishingiz, natijalaringizni saqlash va pochtaga kod yuborish uchun. Biz ma’lumotlarni sotmaymiz, reklama ko‘rsatmaymiz va Google ma’lumotlaridan boshqa maqsadda foydalanmaymiz."],
      ["Kimlar yordam beradi", "Sayt Vercel’da joylashgan, ma’lumotlar bulutli bazada saqlanadi, kirishni Google va GitHub ta’minlaydi, kodli xatlarni pochta xizmati yuboradi. «Matnni tekshirish»ni bosganingizda matningiz ism va pochtasiz sun’iy intellekt xizmatiga (Groq) yoki LanguageTool’ga yuboriladi. Topshiriqlarda shaxsiy ma’lumot yozmang. Sayt administratori foydalanuvchilarning ismi, pochtasi va natijalarini ko‘radi."],
      ["Cookie fayllari", "Faqat kirish va sozlamalar uchun kerakli cookie’lardan foydalanamiz. «Kun topshirig‘i» o‘yinidagi natijalar brauzeringizda saqlanadi."],
      ["Bolalar", "Agar 13 yoshga to‘lmagan bo‘lsangiz, akkauntni ota-onangiz yoki qonuniy vakilingiz yaratishi kerak."],
      ["Ma’lumotlarni o‘chirish", "Akkauntingiz pochtasidan bizga yozing, akkaunt va natijalarni o‘chiramiz."],
      ["Aloqa", "Barcha savollar bo‘yicha shu manzilga yozing:"],
    ],
  },
  en: {
    title: "Privacy policy",
    updated: "Updated 26 December 2026",
    sections: [
      ["What we store", "Your name, email and profile photo from Google or GitHub, if you sign in with them. For email accounts: your address, name and a hashed password, which we cannot read. We also store your progress: lessons, test answers, learned words and study days."],
      ["Why we need it", "To let you sign in, save your progress and receive codes by email. We do not sell data, show ads or use Google data for any other purpose."],
      ["Who helps us", "The site is hosted on Vercel, data is kept in a cloud database, Google and GitHub handle sign-in, and an email service sends the codes. When you press “Check my text”, your text is sent without your name or email to an AI service (Groq) or to LanguageTool. Do not write personal details in your answers. The site administrator can see users’ names, emails and progress."],
      ["Cookies", "We use only cookies needed for sign-in and settings. Progress in the daily game is kept in your browser."],
      ["Children", "If you are under 13, a parent or guardian must create the account."],
      ["Deleting your data", "Write to us from your account’s email address and we will delete your account and progress."],
      ["Contact", "For any question, write to:"],
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: TEXT[locale as Locale]?.title };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const text = TEXT[locale as Locale];

  return (
    <article className="mx-auto w-full max-w-3xl space-y-6 px-4 py-12">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">{text.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{text.updated}</p>
      </header>
      {text.sections.map(([heading, body]) => (
        <section key={heading} className="space-y-2">
          <h2 className="font-display text-xl font-semibold">{heading}</h2>
          <p className="leading-relaxed text-muted-foreground">{body}</p>
        </section>
      ))}
      <p>
        <a href={`mailto:${CONTACT}`} className="font-medium text-primary hover:underline">
          {CONTACT}
        </a>
      </p>
    </article>
  );
}
