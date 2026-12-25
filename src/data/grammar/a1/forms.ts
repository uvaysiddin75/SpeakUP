import type { Mistake } from "@/data/grammar/types";

/** Form tables and common mistakes for the first five A1 units, by lesson slug. */
export const A1_FORMS: Record<string, { forms: string[][]; mistakes: Mistake[] }> = {
  "am-is-are": {
    forms: [
      ["Person", "Verb", "Short"],
      ["I", "am", "I'm"],
      ["he / she / it", "is", "he's / she's / it's"],
      ["we / you / they", "are", "we're / you're / they're"],
    ],
    mistakes: [
      ["I student.", "I am a student.", "В русском глагола нет, в английском он обязателен.", "O‘zbekchada fe’l yo‘q, inglizchada esa u shart."],
      ["My friends is here.", "My friends are here.", "Друзей несколько, поэтому are.", "Do‘stlar bir nechta, shuning uchun are."],
    ],
  },
  "am-not-is-not": {
    forms: [
      ["Full", "Short"],
      ["I am not", "I'm not"],
      ["he / she / it is not", "isn't"],
      ["we / you / they are not", "aren't"],
    ],
    mistakes: [
      ["I no hungry.", "I'm not hungry.", "Отрицание: not после am, is, are.", "Inkor: am, is, are dan keyin not."],
      ["She not is here.", "She isn't here.", "Сначала is, потом not.", "Avval is, keyin not."],
    ],
  },
  "are-you": {
    forms: [
      ["Question", "Yes", "No"],
      ["Are you ready?", "Yes, I am.", "No, I'm not."],
      ["Is he here?", "Yes, he is.", "No, he isn't."],
      ["Are they friends?", "Yes, they are.", "No, they aren't."],
    ],
    mistakes: [
      ["You are ready?", "Are you ready?", "В вопросе are стоит первым.", "Savolda are birinchi turadi."],
      ["Where you are?", "Where are you?", "После where сначала are, потом you.", "where dan keyin avval are, keyin you."],
    ],
  },
  "my-your-his": {
    forms: [
      ["I", "you", "he", "she", "we", "they"],
      ["my", "your", "his", "her", "our", "their"],
    ],
    mistakes: [
      ["She loves his job. (её работа)", "She loves her job.", "Работа принадлежит ей, поэтому her.", "Ish unga (ayolga) tegishli, shuning uchun her."],
      ["It's name is Rex.", "Its name is Rex.", "It's значит it is.", "It's bu it is degani."],
    ],
  },
  "a-an": {
    forms: [
      ["a + consonant sound", "an + vowel sound"],
      ["a book, a car", "an apple, an egg"],
      ["a university", "an hour"],
    ],
    mistakes: [
      ["She is doctor.", "She is a doctor.", "Перед профессией нужен a или an.", "Kasb oldida a yoki an kerak."],
      ["an university", "a university", "Важен звук: university начинается со звука «ю».", "Tovush muhim: university «yu» tovushi bilan boshlanadi."],
    ],
  },
  "one-book-two-books": {
    forms: [
      ["One", "Two or more", "Rule"],
      ["book", "books", "+ s"],
      ["bus, box", "buses, boxes", "+ es"],
      ["baby", "babies", "y → ies"],
      ["man, woman, child", "men, women, children", "learn them"],
    ],
    mistakes: [
      ["two childs", "two children", "У слова child особая форма.", "child so‘zining alohida shakli bor."],
      ["three book", "three books", "После числа больше одного нужна s.", "Birdan katta sondan keyin s kerak."],
    ],
  },
  "this-that": {
    forms: [
      ["–", "Near", "Far"],
      ["One", "this book", "that book"],
      ["Many", "these books", "those books"],
    ],
    mistakes: [
      ["This books are new.", "These books are new.", "Предметов несколько, поэтому these.", "Narsalar bir nechta, shuning uchun these."],
      ["These is my friends.", "These are my friends.", "С these глагол are.", "these bilan fe’l are."],
    ],
  },
  "have-has": {
    forms: [
      ["+", "–", "?"],
      ["I have a car.", "I don't have a car.", "Do you have a car?"],
      ["She has a car.", "She doesn't have a car.", "Does she have a car?"],
    ],
    mistakes: [
      ["He have a dog.", "He has a dog.", "С he, she, it говорим has.", "he, she, it bilan has."],
      ["At me is a car.", "I have a car.", "«У меня есть» по-английски I have.", "«Menda bor» inglizchada I have."],
    ],
  },
  "i-work": {
    forms: [
      ["Person", "Verb"],
      ["I / you / we / they", "work, live, eat"],
    ],
    mistakes: [
      ["I am work in a bank.", "I work in a bank.", "Am рядом с work здесь не нужен.", "Bu yerda work bilan am kerak emas."],
      ["They lives here.", "They live here.", "S нужна только с he, she, it.", "s faqat he, she, it bilan kerak."],
    ],
  },
  "he-works": {
    forms: [
      ["Verb", "He / she / it", "Rule"],
      ["work, live", "works, lives", "+ s"],
      ["go, watch", "goes, watches", "+ es"],
      ["study", "studies", "y → ies"],
      ["have", "has", "learn it"],
    ],
    mistakes: [
      ["She work here.", "She works here.", "С he, she, it глагол получает s.", "he, she, it bilan fe’lga s qo‘shiladi."],
      ["He studys.", "He studies.", "После согласной y меняется на ies.", "Undoshdan keyin y harfi ies ga aylanadi."],
    ],
  },
  "dont-doesnt": {
    forms: [
      ["Person", "No"],
      ["I / you / we / they", "don't work"],
      ["he / she / it", "doesn't work"],
    ],
    mistakes: [
      ["She doesn't works.", "She doesn't work.", "S уже есть в doesn't.", "s allaqachon doesn't ichida bor."],
      ["I not like tea.", "I don't like tea.", "Перед глаголом нужно don't.", "Fe’l oldida don't kerak."],
    ],
  },
  "do-you-does-he": {
    forms: [
      ["Question", "Yes", "No"],
      ["Do you work?", "Yes, I do.", "No, I don't."],
      ["Does she work?", "Yes, she does.", "No, she doesn't."],
    ],
    mistakes: [
      ["Does he works?", "Does he work?", "После does глагол без s.", "does dan keyin fe’l s olmaydi."],
      ["You like tea?", "Do you like tea?", "Вопрос начинаем с do.", "Savol do bilan boshlanadi."],
    ],
  },
  "there-is": {
    forms: [
      ["–", "One", "Many"],
      ["+", "There is a bed.", "There are two beds."],
      ["–", "There isn't a bed.", "There aren't any beds."],
      ["?", "Is there a bed?", "Are there any beds?"],
    ],
    mistakes: [
      ["In the room is a table.", "There is a table in the room.", "Начинаем с there is.", "there is bilan boshlaymiz."],
      ["There is two windows.", "There are two windows.", "Окон несколько: there are.", "Derazalar bir nechta: there are."],
    ],
  },
  "in-on-under": {
    forms: [
      ["in", "on", "under", "next to"],
      ["in the box", "on the table", "under the bed", "next to the door"],
      ["in the room", "on the wall", "under the tree", "next to me"],
    ],
    mistakes: [
      ["The picture is in the wall.", "The picture is on the wall.", "На поверхности: on.", "Yuza ustida: on."],
      ["next the door", "next to the door", "В next to два слова.", "next to ikki so‘zdan iborat."],
    ],
  },
  "at-on-in-time": {
    forms: [
      ["at", "on", "in"],
      ["at six o'clock", "on Monday", "in May"],
      ["at night", "on 5 June", "in 2026"],
      ["at the weekend", "on my birthday", "in the morning"],
    ],
    mistakes: [
      ["in Monday", "on Monday", "С днями говорим on.", "Kunlar bilan on."],
      ["on the morning", "in the morning", "С частями дня in, но at night.", "Kun qismlari bilan in, lekin at night."],
    ],
  },
  "always-never": {
    forms: [
      ["100%", "80%", "50%", "0%"],
      ["always", "usually, often", "sometimes", "never"],
    ],
    mistakes: [
      ["I go always to school by bus.", "I always go to school by bus.", "Always стоит перед глаголом.", "always fe’ldan oldin turadi."],
      ["I never don't eat meat.", "I never eat meat.", "Never уже отрицание.", "never o‘zi inkor."],
    ],
  },
  "can": {
    forms: [
      ["+", "–", "?"],
      ["I can swim.", "I can't swim.", "Can you swim?"],
      ["She can drive.", "She can't drive.", "Can she drive?"],
    ],
    mistakes: [
      ["He can to swim.", "He can swim.", "После can нет to.", "can dan keyin to yo‘q."],
      ["She cans sing.", "She can sing.", "Can никогда не меняется.", "can hech qachon o‘zgarmaydi."],
    ],
  },
  "i-am-reading": {
    forms: [
      ["+", "–", "?"],
      ["I'm reading.", "I'm not reading.", "Are you reading?"],
      ["He's sleeping.", "He isn't sleeping.", "Is he sleeping?"],
      ["They're eating.", "They aren't eating.", "Are they eating?"],
    ],
    mistakes: [
      ["I reading now.", "I'm reading now.", "Без am, is, are нельзя.", "am, is, are tushib qolmasin."],
      ["I'm liking this song.", "I like this song.", "Like не ставим в форму на -ing.", "like -ing shaklida ishlatilmaydi."],
    ],
  },
  "some-any": {
    forms: [
      ["+", "–", "?"],
      ["I have some bread.", "I don't have any bread.", "Do you have any bread?"],
      ["There are some eggs.", "There aren't any eggs.", "Are there any eggs?"],
    ],
    mistakes: [
      ["I don't have some money.", "I don't have any money.", "В отрицании any.", "Inkorda any."],
      ["I have any apples.", "I have some apples.", "В обычном предложении some.", "Oddiy gapda some."],
    ],
  },
  "was-were": {
    forms: [
      ["Now", "Yesterday", "No"],
      ["I am / he is", "I was / he was", "wasn't"],
      ["we / you / they are", "we / you / they were", "weren't"],
    ],
    mistakes: [
      ["We was at home.", "We were at home.", "С we, you, they говорим were.", "we, you, they bilan were."],
      ["Yesterday I am ill.", "Yesterday I was ill.", "О вчерашнем дне: was.", "Kecha haqida: was."],
    ],
  },
};
