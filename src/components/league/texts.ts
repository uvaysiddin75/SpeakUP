import type { Text } from "@/data/study/types";

/** Words of the rating and invitations: English, Russian, Uzbek. */
export const T = {
  title: ["Rating of the week", "Рейтинг недели", "Hafta reytingi"],
  lead: [
    "Points come from lessons, tests and words. A new week starts on Monday, and everyone begins from zero.",
    "Очки дают уроки, тесты и слова. В понедельник начинается новая неделя, и все снова с нуля.",
    "Ball darslar, testlar va so‘zlar uchun beriladi. Dushanbadan yangi hafta boshlanadi va hamma noldan boshlaydi.",
  ],
  daysLeft: ["Days left", "Осталось дней", "Qolgan kunlar"],
  everyone: ["Everyone", "Все", "Hamma"],
  friends: ["Friends", "Друзья", "Do‘stlar"],
  you: ["you", "вы", "siz"],
  streak: ["Days in a row", "Дней подряд", "Ketma-ket kunlar"],
  empty: [
    "Nobody has points yet. Finish one lesson and you will be first.",
    "Очков пока ни у кого нет. Пройдите один урок и станете первым.",
    "Hali hech kimda ball yo‘q. Bitta dars o‘ting va birinchi bo‘ling.",
  ],
  noFriends: [
    "You have no friends here yet. Send them your link.",
    "Здесь пока нет друзей. Отправьте им свою ссылку.",
    "Bu yerda hali do‘stlaringiz yo‘q. Ularga havolangizni yuboring.",
  ],
  study: ["Go to lessons", "К урокам", "Darslarga o‘tish"],
  joinTitle: ["Take part", "Участвуйте в рейтинге", "Reytingda qatnashing"],
  joinText: [
    "Now nobody sees you here. After you take part, others see only this name, your emblem, points and days in a row. Your photo, phone and city stay hidden.",
    "Сейчас вас здесь никто не видит. Когда вы вступите, другие увидят только это имя, эмблему, очки и дни подряд. Фото, телефон и город останутся скрыты.",
    "Hozir sizni bu yerda hech kim ko‘rmaydi. Qatnashsangiz, boshqalar faqat shu ism, emblema, ball va ketma-ket kunlarni ko‘radi. Rasm, telefon va shahar yashirin qoladi.",
  ],
  name: ["Name in the rating", "Имя в рейтинге", "Reytingdagi ism"],
  nameHint: [
    "2 to 20 letters. You can use a nickname; do not write your surname.",
    "От 2 до 20 букв. Можно псевдоним, фамилию лучше не писать.",
    "2 dan 20 tagacha harf. Taxallus ham bo‘ladi, familiyani yozmagan ma’qul.",
  ],
  badName: [
    "This name does not work. Use 2 to 20 letters, without links or rude words.",
    "Такое имя не подойдёт. Нужно от 2 до 20 букв, без ссылок и грубых слов.",
    "Bunday ism to‘g‘ri kelmaydi. 2 dan 20 tagacha harf, havola va qo‘pol so‘zlarsiz.",
  ],
  join: ["Take part", "Участвовать", "Qatnashish"],
  save: ["Save name", "Сохранить имя", "Ismni saqlash"],
  saved: ["Saved", "Сохранено", "Saqlandi"],
  leave: ["Leave the rating", "Выйти из рейтинга", "Reytingdan chiqish"],
  hiddenNote: [
    "The administrator has removed you from the open rating. Friends still see you. Write to us if this is a mistake.",
    "Администратор убрал вас из общего рейтинга. Друзья вас видят. Если это ошибка, напишите нам.",
    "Administrator sizni umumiy reytingdan olib tashlagan. Do‘stlaringiz sizni ko‘radi. Agar bu xato bo‘lsa, bizga yozing.",
  ],
  myPlace: ["My place", "Моё место", "Mening o‘rnim"],
  settings: ["My name here", "Моё имя здесь", "Bu yerdagi ismim"],
  emblem: ["Make an emblem", "Собрать эмблему", "Emblema yasash"],
  inviteTitle: ["Call a friend", "Позовите друга", "Do‘stingizni chaqiring"],
  inviteText: [
    "Send this link. When your friend accepts, you will see each other's points.",
    "Отправьте эту ссылку. Когда друг примет приглашение, вы увидите очки друг друга.",
    "Shu havolani yuboring. Do‘stingiz taklifni qabul qilsa, bir-biringizning ballaringizni ko‘rasiz.",
  ],
  share: ["Send the link", "Отправить ссылку", "Havolani yuborish"],
  copied: ["Link copied", "Ссылка скопирована", "Havola nusxalandi"],
  shareText: [
    "Let's learn together on SpeakUp: English, code and maths.",
    "Давай учиться вместе на SpeakUp: английский, код и математика.",
    "Keling, SpeakUp’da birga o‘qiymiz: ingliz tili, kod va matematika.",
  ],
  winners: ["Best last week", "Лучшие прошлой недели", "O‘tgan haftaning eng yaxshilari"],
  how: ["How to get points", "За что дают очки", "Ball nima uchun beriladi"],
  how1: ["A finished lesson", "Пройденный урок", "O‘tilgan dars"],
  how2: ["A passed test", "Сданный тест", "Topshirilgan test"],
  how3: ["A checked text", "Проверенный текст", "Tekshirilgan matn"],
  how4: ["Practice", "Практика", "Mashq"],
  how5: ["A learned word", "Выученное слово", "O‘rganilgan so‘z"],
  howNote: [
    "The same task counts once a day.",
    "Одно и то же задание считается один раз в день.",
    "Bitta topshiriq kuniga bir marta hisoblanadi.",
  ],
  remove: ["Remove from friends", "Убрать из друзей", "Do‘stlardan o‘chirish"],
  hide: ["Hide", "Скрыть", "Yashirish"],
  sure: ["Remove?", "Убрать?", "O‘chirilsinmi?"],
  yes: ["Yes", "Да", "Ha"],
  no: ["No", "Нет", "Yo‘q"],
  failed: [
    "It did not work. Check the internet and press again.",
    "Не получилось. Проверьте интернет и нажмите ещё раз.",
    "Bo‘lmadi. Internetni tekshirib, yana bosing.",
  ],
  invites: ["invites you to learn together", "зовёт вас учиться вместе", "sizni birga o‘qishga chaqirmoqda"],
  invitesText: [
    "SpeakUp has lessons of English, HTML, CSS, JavaScript, Python and maths. Friends see each other's points for the week: only the name, emblem, points and days in a row.",
    "На SpeakUp есть уроки английского, HTML, CSS, JavaScript, Python и математики. Друзья видят очки друг друга за неделю: только имя, эмблему, очки и дни подряд.",
    "SpeakUp’da ingliz tili, HTML, CSS, JavaScript, Python va matematika darslari bor. Do‘stlar bir-birining haftalik ballarini ko‘radi: faqat ism, emblema, ball va ketma-ket kunlar.",
  ],
  accept: ["Accept", "Принять", "Qabul qilish"],
  later: ["Not now", "Не сейчас", "Hozir emas"],
  register: ["Sign up and accept", "Зарегистрироваться", "Ro‘yxatdan o‘tish"],
  login: ["I have an account", "У меня есть аккаунт", "Akkauntim bor"],
  gone: [
    "This invitation no longer works. Ask your friend for a new link.",
    "Это приглашение больше не работает. Попросите у друга новую ссылку.",
    "Bu taklif endi ishlamaydi. Do‘stingizdan yangi havola so‘rang.",
  ],
  self: [
    "This is your own invitation. Send it to a friend.",
    "Это ваше собственное приглашение. Отправьте его другу.",
    "Bu o‘zingizning taklifingiz. Uni do‘stingizga yuboring.",
  ],
  full: [
    "One of you already has 100 friends.",
    "У одного из вас уже 100 друзей.",
    "Birortangizda allaqachon 100 ta do‘st bor.",
  ],
  home: ["To the main page", "На главную", "Bosh sahifaga"],
} satisfies Record<string, Text>;

/** "1 очко, 2 очка, 5 очков" */
export function pointsWord(locale: string, count: number) {
  if (locale === "uz") return "ball";
  if (locale !== "ru") return count === 1 ? "point" : "points";
  const form = new Intl.PluralRules("ru").select(count);
  return form === "one" ? "очко" : form === "few" ? "очка" : "очков";
}

export type LeagueText = keyof typeof T;
