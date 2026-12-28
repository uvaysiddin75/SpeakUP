import type { Text } from "@/data/study/types";

/** Words of the certificates: English, Russian, Uzbek. */
export const T = {
  title: ["Certificates", "Сертификаты", "Sertifikatlar"],
  lead: [
    "Finish every lesson of a course or pass the final test of an English level, and get a certificate with your name.",
    "Пройдите все уроки курса или сдайте итоговый тест уровня английского, и получите сертификат со своим именем.",
    "Kursning barcha darslarini o‘ting yoki ingliz tili darajasining yakuniy testini topshiring va ismingiz yozilgan sertifikat oling.",
  ],
  note: [
    "This is a SpeakUp certificate, not a state document.",
    "Это сертификат сайта SpeakUp, а не государственный документ.",
    "Bu SpeakUp saytining sertifikati, davlat hujjati emas.",
  ],
  courses: ["Courses", "Курсы", "Kurslar"],
  levels: ["English levels", "Уровни английского", "Ingliz tili darajalari"],
  get: ["Get the certificate", "Получить сертификат", "Sertifikat olish"],
  open: ["Open", "Открыть", "Ochish"],
  go: ["Continue", "Продолжить", "Davom etish"],
  start: ["Start", "Начать", "Boshlash"],
  toTest: ["To the level", "К уровню", "Darajaga o‘tish"],
  notPassed: ["Final test not passed yet", "Итоговый тест ещё не сдан", "Yakuniy test hali topshirilmagan"],
  lessons: ["Lessons", "Уроков", "Darslar"],
  name: ["Name and surname on the certificate", "Имя и фамилия на сертификате", "Sertifikatdagi ism va familiya"],
  nameHint: [
    "Anyone with the link to the certificate will see this name.",
    "Это имя увидит каждый, у кого есть ссылка на сертификат.",
    "Bu ismni sertifikat havolasi bor har bir kishi ko‘radi.",
  ],
  badName: [
    "Write both the name and the surname in letters, for example Aziza Karimova.",
    "Напишите и имя, и фамилию буквами, например Азиза Каримова.",
    "Ism va familiyani harflar bilan yozing, masalan Aziza Karimova.",
  ],
  failed: [
    "It did not work. Check the internet and press again.",
    "Не получилось. Проверьте интернет и нажмите ещё раз.",
    "Bo‘lmadi. Internetni tekshirib, yana bosing.",
  ],
  pdf: ["Download PDF", "Скачать PDF", "PDF yuklab olish"],
  picture: ["Download picture", "Скачать картинку", "Rasmini yuklab olish"],
  share: ["Send the link", "Отправить ссылку", "Havolani yuborish"],
  copied: ["Link copied", "Ссылка скопирована", "Havola nusxalandi"],
  fixName: ["Correct the name", "Исправить имя", "Ismni tuzatish"],
  save: ["Save", "Сохранить", "Saqlash"],
  real: ["This certificate is real", "Сертификат настоящий", "Sertifikat haqiqiy"],
  realText: [
    "SpeakUp gave it to the person whose name is written on it.",
    "Его выдал сайт SpeakUp человеку, чьё имя на нём написано.",
    "Uni SpeakUp sayti ustida ismi yozilgan odamga bergan.",
  ],
  // On the paper itself
  paper: ["Certificate", "Сертификат", "Sertifikat"],
  given: ["This certificate is given to", "Этот сертификат получает", "Ushbu sertifikat egasi"],
  forCourse: ["for finishing the whole course", "за полностью пройденный курс", "quyidagi kursni to‘liq o‘tgani uchun"],
  forTest: ["for passing the final test", "за сданный итоговый тест", "yakuniy testni topshirgani uchun"],
  date: ["Date", "Дата", "Sana"],
  author: ["Author of SpeakUp", "Автор сайта SpeakUp", "SpeakUp sayti muallifi"],
  check: ["Check it here", "Проверить здесь", "Shu yerda tekshiring"],
  englishLevel: ["English, level", "Английский, уровень", "Ingliz tili, daraja"],
} satisfies Record<string, Text>;
