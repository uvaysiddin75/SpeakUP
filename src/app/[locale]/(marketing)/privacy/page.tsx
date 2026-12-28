import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalPage, type LegalText } from "@/components/site/legal-page";
import type { Locale } from "@/i18n/routing";

const TEXT: Record<Locale, LegalText> = {
  ru: {
    title: "Политика конфиденциальности",
    updated: "Обновлено 26 декабря 2026 года",
    sections: [
      ["Какие данные мы храним", "Имя, почту и фото профиля из аккаунта Google или GitHub, если вы входите через них. При входе по почте: адрес, имя и пароль в хешированном виде, сам пароль мы не видим. Ещё мы храним прогресс: уроки, ответы в тестах, выученные слова и дни занятий."],
      ["Ваш профиль", "Фото, обложку, город, телефон, Telegram, цель и рассказ о себе вы добавляете сами, это необязательно. На сайте их видите только вы. Администратор может увидеть их в базе данных. Стереть их можно в любой момент: удалите текст или фото в профиле. Место съёмки мы убираем из фото до отправки."],
      ["Рейтинг и друзья", "В общем рейтинге вы появляетесь, только если сами нажмёте «Участвовать». Другие видят имя, которое вы выбрали, эмблему, очки и дни подряд. То же видят друзья, чьё приглашение вы приняли или кто принял ваше. Фото, фамилию, почту, телефон и город мы там не показываем. Выйти из рейтинга и убрать друга можно в любой момент."],
      ["Сертификаты", "Имя на сертификат вы пишете сами. Его увидит каждый, кому вы дали ссылку на сертификат. В поисковые системы эта страница не попадает."],
      ["Напоминания", "Письма с напоминаниями приходят, только если вы сами включили их в настройках. Отключить их можно там же или по ссылке в каждом письме."],
      ["Зачем они нужны", "Чтобы вы могли войти, сохранять прогресс и получать коды на почту. Мы не продаём данные, не показываем рекламу и не используем данные Google для других целей."],
      ["Кто помогает нам работать", "Сайт размещён на Vercel, данные лежат в облачной базе данных, вход обеспечивают Google и GitHub, письма с кодами отправляет почтовый сервис. Когда вы нажимаете «Проверить текст», ваш текст без имени и почты отправляется сервису искусственного интеллекта (Groq) или LanguageTool. Так же, без имени и почты, ему отправляются ваши ответы, когда сайт объясняет их с помощью ИИ. Не пишите в заданиях личные данные. Администратор сайта видит имя, почту и прогресс пользователей."],
      ["Файлы cookie", "Мы используем только cookie, которые нужны для входа и настроек. Одна из них запоминает, что вы уже видели приглашение в Telegram-канал. Прогресс игры «Задание дня» и черновики кода хранятся в вашем браузере."],
      ["Другие сайты", "На сайте есть ссылки на Telegram, книги и статьи Википедии. Там действуют правила этих сайтов. Мы не проверяем, подписались ли вы на канал, и не получаем ваши данные из Telegram."],
      ["Как мы защищаем данные", "Сайт работает только по защищённому соединению HTTPS. Пароли хранятся в хешированном виде, коды из писем быстро устаревают, а число попыток входа ограничено. Полной защиты в интернете не бывает, поэтому придумайте отдельный пароль для этого сайта."],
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
      ["Profilingiz", "Rasm, muqova, shahar, telefon, Telegram, maqsad va o‘zingiz haqingizdagi matnni o‘zingiz qo‘shasiz, bu majburiy emas. Saytda ularni faqat siz ko‘rasiz. Administrator ularni ma’lumotlar bazasida ko‘rishi mumkin. Istalgan payt o‘chirish mumkin: profildagi matn yoki rasmni o‘chiring. Suratga olingan joyni rasm yuborilishidan oldin fayldan olib tashlaymiz."],
      ["Reyting va do‘stlar", "Umumiy reytingda faqat o‘zingiz «Qatnashish» tugmasini bossangiz ko‘rinasiz. Boshqalar siz tanlagan ism, emblema, ball va ketma-ket kunlarni ko‘radi. Taklifini qabul qilgan yoki taklifingizni qabul qilgan do‘stlar ham shuni ko‘radi. Rasm, familiya, pochta, telefon va shaharni u yerda ko‘rsatmaymiz. Istalgan payt reytingdan chiqish va do‘stni o‘chirish mumkin."],
      ["Sertifikatlar", "Sertifikatdagi ismni o‘zingiz yozasiz. Uni siz havola bergan har bir kishi ko‘radi. Bu sahifa qidiruv tizimlariga tushmaydi."],
      ["Eslatmalar", "Eslatma xatlari faqat sozlamalarda o‘zingiz yoqsangiz keladi. Ularni o‘sha yerda yoki har bir xatdagi havola orqali o‘chirish mumkin."],
      ["Ular nima uchun kerak", "Kirishingiz, natijalaringizni saqlash va pochtaga kod yuborish uchun. Biz ma’lumotlarni sotmaymiz, reklama ko‘rsatmaymiz va Google ma’lumotlaridan boshqa maqsadda foydalanmaymiz."],
      ["Kimlar yordam beradi", "Sayt Vercel’da joylashgan, ma’lumotlar bulutli bazada saqlanadi, kirishni Google va GitHub ta’minlaydi, kodli xatlarni pochta xizmati yuboradi. «Matnni tekshirish»ni bosganingizda matningiz ism va pochtasiz sun’iy intellekt xizmatiga (Groq) yoki LanguageTool’ga yuboriladi. Sayt javoblaringizni sun’iy intellekt yordamida tushuntirganda, ular ham xuddi shunday, ism va pochtasiz yuboriladi. Topshiriqlarda shaxsiy ma’lumot yozmang. Sayt administratori foydalanuvchilarning ismi, pochtasi va natijalarini ko‘radi."],
      ["Cookie fayllari", "Faqat kirish va sozlamalar uchun kerakli cookie’lardan foydalanamiz. «Kun topshirig‘i» o‘yinidagi natijalar va kod qoralamalari brauzeringizda saqlanadi. Cookie’lardan biri Telegram kanalga taklifni ko‘rganingizni eslab qoladi."],
      ["Boshqa saytlar", "Saytda Telegram, kitoblar va Vikipediya maqolalariga havolalar bor. U yerda o‘sha saytlarning qoidalari amal qiladi. Kanalga obuna bo‘lganingizni tekshirmaymiz va Telegramdan ma’lumotlaringizni olmaymiz."],
      ["Ma’lumotlarni qanday himoya qilamiz", "Sayt faqat himoyalangan HTTPS ulanishida ishlaydi. Parollar xeshlangan holda saqlanadi, xatdagi kodlar tez eskiradi, kirishga urinishlar soni cheklangan. Internetda to‘liq himoya bo‘lmaydi, shuning uchun bu sayt uchun alohida parol o‘ylab toping."],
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
      ["Your profile", "You add your photo, cover, city, phone, Telegram, goal and a few words about yourself only if you want to. On the site only you see them. The administrator can see them in the database. You can erase them at any time: delete the text or the photo in your profile. We remove the place where a photo was taken before it is sent."],
      ["Rating and friends", "You appear in the open rating only if you press Take part. Others see the name you chose, your emblem, points and days in a row. Friends whose invitation you accepted, or who accepted yours, see the same. We do not show your photo, surname, email, phone or city there. You can leave the rating or remove a friend at any time."],
      ["Certificates", "You write the name for the certificate yourself. Everyone you give the link to will see it. The page does not appear in search engines."],
      ["Reminders", "Reminder letters come only if you switch them on in the settings. You can switch them off there or with the link in every letter."],
      ["Why we need it", "To let you sign in, save your progress and receive codes by email. We do not sell data, show ads or use Google data for any other purpose."],
      ["Who helps us", "The site is hosted on Vercel, data is kept in a cloud database, Google and GitHub handle sign-in, and an email service sends the codes. When you press “Check my text”, your text is sent without your name or email to an AI service (Groq) or to LanguageTool. Your answers go to it in the same way, without your name or email, when the site explains them with AI. Do not write personal details in your answers. The site administrator can see users’ names, emails and progress."],
      ["Cookies", "We use only cookies needed for sign-in and settings. One of them remembers that you have already seen the invitation to the Telegram channel. Progress in the daily game and drafts of your code are kept in your browser."],
      ["Other sites", "The site links to Telegram, books and Wikipedia articles. Those sites have their own rules. We do not check whether you joined the channel and receive no data about you from Telegram."],
      ["How we protect data", "The site works only over a secure HTTPS connection. Passwords are stored hashed, codes from emails expire quickly and the number of sign-in attempts is limited. Nothing on the internet is fully safe, so use a separate password for this site."],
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
  return <LegalPage text={TEXT[locale as Locale]} />;
}
