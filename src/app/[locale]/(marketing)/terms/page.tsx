import type { Metadata } from "next";
import { getLocale, setRequestLocale } from "next-intl/server";
import { LegalPage, type LegalText } from "@/components/site/legal-page";
import type { Locale } from "@/i18n/routing";

const TEXT: Record<Locale, LegalText> = {
  ru: {
    title: "Правила сайта и авторские права",
    updated: "Обновлено 26 декабря 2026 года",
    sections: [
      ["О чём эти правила", "SpeakUp это учебный сайт. Пользуясь им, вы соглашаетесь с этими правилами. Если вы с ними не согласны, пожалуйста, не пользуйтесь сайтом."],
      ["Кому принадлежат материалы", "Уроки, задания, тексты, рисунки, оформление и название SpeakUp принадлежат владельцу сайта, если рядом не указано другое. Их нельзя копировать на другие сайты, продавать или выдавать за свои без письменного разрешения."],
      ["Что можно делать", "Учиться самому и показывать уроки ученикам и друзьям. Печатать главы наших книг для себя или класса. Делиться ссылками. Цитировать небольшой отрывок со ссылкой на SpeakUp."],
      ["Чужие материалы", "В библиотеке есть ссылки на книги других авторов. Мы не храним эти книги у себя, они открываются на сайтах издателей, и их права остаются у авторов. Рядом с книгой указана лицензия. Новости берутся из Википедии по лицензии CC BY-SA 4.0. Если вы автор и считаете, что ваши права нарушены, напишите нам, и мы проверим и уберём материал."],
      ["Ваш аккаунт", "Указывайте свою почту и никому не сообщайте пароль. Один аккаунт нужен одному человеку. Если вам меньше 13 лет, аккаунт создаёт родитель или законный представитель."],
      ["Ваши тексты", "Сочинения и ответы остаются вашими. Мы храним их, чтобы показывать вам прогресс и проверять ошибки, и не публикуем без вашего согласия."],
      ["Чего делать нельзя", "Взламывать сайт, мешать его работе, собирать данные других пользователей, автоматически скачивать весь сайт, писать в заданиях оскорбления или чужие личные данные. За такие действия мы можем закрыть аккаунт."],
      ["Знания по безопасности", "Курс кибербезопасности учит защищать себя и свои устройства. Проверять чужие сайты и аккаунты без разрешения владельца незаконно."],
      ["Бесплатно и без гарантий", "Уроки бесплатные. Мы стараемся, чтобы в них не было ошибок, но не можем этого обещать, как и того, что сайт всегда будет доступен. Объяснения искусственного интеллекта бывают неточными. Сайт не выдаёт официальных сертификатов."],
      ["Изменения", "Правила могут меняться. Дата последнего изменения указана вверху страницы."],
      ["Связь", "Вопросы о правах и правилах присылайте на почту:"],
    ],
  },
  uz: {
    title: "Sayt qoidalari va mualliflik huquqi",
    updated: "2026-yil 26-dekabrda yangilangan",
    sections: [
      ["Bu qoidalar nima haqida", "SpeakUp o‘quv saytidir. Undan foydalanib, siz shu qoidalarga rozi bo‘lasiz. Rozi bo‘lmasangiz, iltimos, saytdan foydalanmang."],
      ["Materiallar kimga tegishli", "Boshqa manba ko‘rsatilmagan bo‘lsa, darslar, topshiriqlar, matnlar, rasmlar, bezak va SpeakUp nomi sayt egasiga tegishli. Ularni yozma ruxsatsiz boshqa saytlarga ko‘chirish, sotish yoki o‘zingizniki deb ko‘rsatish mumkin emas."],
      ["Nimalar mumkin", "O‘zingiz o‘qish, darslarni o‘quvchilar va do‘stlarga ko‘rsatish. Kitoblarimiz boblarini o‘zingiz yoki sinf uchun chop etish. Havolalarni ulashish. SpeakUp’ga havola bilan kichik parchadan iqtibos olish."],
      ["Boshqa mualliflar materiallari", "Kutubxonada boshqa mualliflarning kitoblariga havolalar bor. Biz bu kitoblarni saqlamaymiz, ular nashriyot saytlarida ochiladi, huquqlari mualliflarda qoladi. Kitob yonida litsenziya ko‘rsatilgan. Yangiliklar Vikipediyadan CC BY-SA 4.0 litsenziyasi bo‘yicha olinadi. Agar siz muallif bo‘lsangiz va huquqingiz buzilgan deb hisoblasangiz, bizga yozing, tekshirib, materialni olib tashlaymiz."],
      ["Akkauntingiz", "O‘z pochtangizni ko‘rsating va parolni hech kimga aytmang. Bitta akkaunt bir kishi uchun. 13 yoshga to‘lmagan bo‘lsangiz, akkauntni ota-onangiz yoki qonuniy vakilingiz yaratadi."],
      ["Matnlaringiz", "Insho va javoblaringiz o‘zingizniki bo‘lib qoladi. Biz ularni natijangizni ko‘rsatish va xatolarni tekshirish uchun saqlaymiz, roziligingizsiz e’lon qilmaymiz."],
      ["Nimalar mumkin emas", "Saytni buzish, ishiga xalaqit berish, boshqa foydalanuvchilar ma’lumotlarini yig‘ish, butun saytni avtomatik yuklab olish, topshiriqlarda haqorat yoki birovning shaxsiy ma’lumotini yozish. Bunday harakatlar uchun akkauntni yopishimiz mumkin."],
      ["Xavfsizlik bilimlari", "Kiberxavfsizlik kursi o‘zingizni va qurilmalaringizni himoya qilishni o‘rgatadi. Birovning sayti yoki akkauntini egasining ruxsatisiz tekshirish qonunga zid."],
      ["Bepul va kafolatsiz", "Darslar bepul. Ularda xato bo‘lmasligiga harakat qilamiz, lekin buni ham, sayt doim ishlab turishini ham va’da qila olmaymiz. Sun’iy intellekt tushuntirishlari noaniq bo‘lishi mumkin. Sayt rasmiy sertifikat bermaydi."],
      ["O‘zgarishlar", "Qoidalar o‘zgarishi mumkin. Oxirgi o‘zgarish sanasi sahifa boshida ko‘rsatilgan."],
      ["Aloqa", "Huquq va qoidalar bo‘yicha savollarni shu pochtaga yuboring:"],
    ],
  },
  en: {
    title: "Site rules and copyright",
    updated: "Updated 26 December 2026",
    sections: [
      ["What these rules are about", "SpeakUp is a learning site. By using it you agree to these rules. If you do not agree, please do not use the site."],
      ["Who owns the materials", "The lessons, tasks, texts, drawings, design and the name SpeakUp belong to the owner of the site unless something else is stated next to them. You may not copy them to other sites, sell them or present them as your own without written permission."],
      ["What you may do", "Learn from the lessons and show them to students and friends. Print chapters of our books for yourself or your class. Share links. Quote a short passage with a link to SpeakUp."],
      ["Materials by others", "The library links to books by other authors. We do not keep those books: they open on the publishers’ sites, and the rights stay with the authors. The licence is shown next to each book. The news comes from Wikipedia under the CC BY-SA 4.0 licence. If you are an author and believe your rights are violated, write to us, and we will check and remove the material."],
      ["Your account", "Use your own email address and keep your password to yourself. One account is for one person. If you are under 13, a parent or guardian creates the account."],
      ["Your texts", "Your essays and answers stay yours. We keep them to show your progress and check mistakes, and we do not publish them without your consent."],
      ["What is not allowed", "Attacking the site, disturbing its work, collecting other users’ data, downloading the whole site automatically, or writing insults or other people’s personal details in tasks. We may close an account for this."],
      ["Knowledge of security", "The cybersecurity course teaches you to protect yourself and your devices. Testing other people’s sites and accounts without the owner’s permission is illegal."],
      ["Free, without guarantees", "The lessons are free. We try to keep them free of mistakes, but we cannot promise that, or that the site will always be available. Explanations by artificial intelligence can be inaccurate. The site does not issue official certificates."],
      ["Changes", "The rules may change. The date of the last change is at the top of the page."],
      ["Contact", "Send questions about rights and rules to:"],
    ],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return { title: TEXT[(await getLocale()) as Locale]?.title };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage text={TEXT[locale as Locale]} />;
}
