import type { Text } from "@/data/study/types";

/** Books by other authors that are legally free to read. We only link to the official page. */
export type FreeBook = {
  title: string;
  author: string;
  url: string;
  topic: "code" | "math" | "science" | "life" | "fiction";
  language: "en" | "ru";
  licence: string;
  /** Rough level of English needed to read it */
  level?: string;
  about: Text;
};

const NC = "CC BY-NC-SA";
const PD = "Public domain";

const openstax = (
  slug: string,
  title: string,
  topic: FreeBook["topic"],
  about: Text,
  licence = NC,
): FreeBook => ({
  title,
  author: "OpenStax",
  url: `https://openstax.org/details/books/${slug}`,
  topic,
  language: "en",
  licence,
  about,
});

const gutenberg = (id: number, title: string, author: string, level: string, about: Text): FreeBook => ({
  title,
  author,
  url: `https://www.gutenberg.org/ebooks/${id}`,
  topic: "fiction",
  language: "en",
  licence: PD,
  level,
  about,
});

export const FREE_BOOKS: FreeBook[] = [
  {
    title: "Pro Git",
    author: "Scott Chacon, Ben Straub",
    url: "https://git-scm.com/book/ru/v2",
    topic: "code",
    language: "ru",
    licence: "CC BY-NC-SA 3.0",
    about: ["The main book about Git, here in Russian.", "Главная книга о Git, полностью на русском.", "Git haqidagi asosiy kitob, rus tilida."],
  },
  {
    title: "MDN: изучение веб-разработки",
    author: "MDN Web Docs",
    url: "https://developer.mozilla.org/ru/docs/Learn",
    topic: "code",
    language: "ru",
    licence: "CC BY-SA",
    about: ["HTML, CSS and JavaScript from the first page.", "HTML, CSS и JavaScript с первой страницы.", "HTML, CSS va JavaScript birinchi sahifadan."],
  },
  {
    title: "Современный учебник JavaScript",
    author: "Илья Кантор",
    url: "https://learn.javascript.ru/",
    topic: "code",
    language: "ru",
    licence: "Free to read",
    about: ["JavaScript from variables to large programs, with tasks.", "JavaScript от переменных до больших программ, с задачами.", "JavaScript: o‘zgaruvchilardan katta dasturlargacha, masalalar bilan."],
  },
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    url: "https://eloquentjavascript.net/",
    topic: "code",
    language: "en",
    licence: "CC BY-NC 3.0",
    about: ["JavaScript and the way a programmer thinks. Has projects.", "JavaScript и то, как думает программист. Есть проекты.", "JavaScript va dasturchi qanday o‘ylashi. Loyihalari bor."],
  },
  {
    title: "Automate the Boring Stuff with Python",
    author: "Al Sweigart",
    url: "https://automatetheboringstuff.com/3e",
    topic: "code",
    language: "en",
    licence: "CC BY-NC-SA 4.0",
    about: ["Python for everyday work: files, tables, web pages.", "Python для повседневных дел: файлы, таблицы, веб-страницы.", "Kundalik ishlar uchun Python: fayllar, jadvallar, veb-sahifalar."],
  },
  {
    title: "Think Python, 3rd edition",
    author: "Allen B. Downey",
    url: "https://allendowney.github.io/ThinkPython",
    topic: "code",
    language: "en",
    licence: "CC BY-NC-SA",
    about: ["A calm first book about programming.", "Спокойная первая книга о программировании.", "Dasturlash haqida shoshirmaydigan birinchi kitob."],
  },
  {
    title: "Python for Everybody",
    author: "Charles R. Severance",
    url: "https://www.py4e.com/book",
    topic: "code",
    language: "en",
    licence: NC,
    about: ["Python through working with data.", "Python через работу с данными.", "Ma’lumotlar bilan ishlash orqali Python."],
  },
  {
    title: "A Byte of Python",
    author: "Swaroop C H",
    url: "https://python.swaroopch.com/",
    topic: "code",
    language: "en",
    licence: "CC BY-SA",
    about: ["A short tutorial for complete beginners.", "Короткий учебник для тех, кто начинает с нуля.", "Noldan boshlovchilar uchun qisqa darslik."],
  },
  {
    title: "Select Star SQL",
    author: "Zi Chong Kao",
    url: "https://selectstarsql.com/",
    topic: "code",
    language: "en",
    licence: "Free to read",
    about: ["An interactive book: you write queries on the page.", "Интерактивная книга: запросы пишут прямо на странице.", "Interaktiv kitob: so‘rovlar sahifaning o‘zida yoziladi."],
  },
  {
    title: "Use The Index, Luke",
    author: "Markus Winand",
    url: "https://use-the-index-luke.com/",
    topic: "code",
    language: "en",
    licence: "CC BY-NC-ND 3.0",
    about: ["How to make database queries fast. After the SQL course.", "Как ускорить запросы к базе. После курса по SQL.", "Bazaga so‘rovlarni qanday tezlashtirish. SQL kursidan keyin."],
  },
  openstax("introduction-python-programming", "Introduction to Python Programming", "code", ["A full college course in Python.", "Полный курс Python для колледжа.", "Kollej uchun to‘liq Python kursi."]),
  openstax("introduction-computer-science", "Introduction to Computer Science", "code", ["How computers, networks and programs work.", "Как устроены компьютеры, сети и программы.", "Kompyuterlar, tarmoqlar va dasturlar qanday tuzilgan."]),
  openstax("principles-data-science", "Principles of Data Science", "code", ["Collecting data, finding patterns, telling the result.", "Сбор данных, поиск закономерностей, рассказ о результате.", "Ma’lumot yig‘ish, qonuniyat topish, natijani aytib berish."]),
  openstax("workplace-software-skills", "Workplace Software and Skills", "code", ["Documents, tables and presentations for work.", "Документы, таблицы и презентации для работы.", "Ish uchun hujjatlar, jadvallar va taqdimotlar."]),
  openstax("foundations-information-systems", "Foundations of Information Systems", "code", ["How companies use data and technology.", "Как компании работают с данными и технологиями.", "Kompaniyalar ma’lumot va texnologiyalardan qanday foydalanadi."]),

  openstax("prealgebra-2e", "Prealgebra 2e", "math", ["Fractions, percents and the first equations.", "Дроби, проценты и первые уравнения.", "Kasrlar, foizlar va birinchi tenglamalar."]),
  openstax("elementary-algebra-2e", "Elementary Algebra 2e", "math", ["School algebra from the beginning.", "Школьная алгебра с начала.", "Maktab algebrasi boshidan."]),
  openstax("intermediate-algebra-2e", "Intermediate Algebra 2e", "math", ["Functions, roots and quadratic equations.", "Функции, корни и квадратные уравнения.", "Funksiyalar, ildizlar va kvadrat tenglamalar."]),
  openstax("algebra-and-trigonometry-2e", "Algebra and Trigonometry 2e", "math", ["Algebra together with sines and cosines.", "Алгебра вместе с синусами и косинусами.", "Algebra sinus va kosinuslar bilan birga."]),
  openstax("precalculus-2e", "Precalculus 2e", "math", ["Everything you need before derivatives.", "Всё, что нужно знать до производных.", "Hosilalardan oldin bilish kerak bo‘lgan hamma narsa."]),
  openstax("calculus-volume-1", "Calculus, volume 1", "math", ["Limits, derivatives and integrals.", "Пределы, производные и интегралы.", "Limitlar, hosilalar va integrallar."]),
  openstax("calculus-volume-2", "Calculus, volume 2", "math", ["Methods of integration, series, equations.", "Способы интегрирования, ряды, уравнения.", "Integrallash usullari, qatorlar, tenglamalar."]),
  openstax("calculus-volume-3", "Calculus, volume 3", "math", ["Several variables and vectors.", "Несколько переменных и векторы.", "Bir necha o‘zgaruvchi va vektorlar."]),
  openstax("introductory-statistics-2e", "Introductory Statistics 2e", "math", ["Averages, chance and honest conclusions.", "Средние, вероятность и честные выводы.", "O‘rtacha qiymatlar, ehtimollik va to‘g‘ri xulosalar."]),
  openstax("statistics", "Statistics", "math", ["Statistics for high school.", "Статистика для старших классов.", "Yuqori sinflar uchun statistika."], "CC BY"),

  openstax("physics", "Physics", "science", ["Physics for high school.", "Физика для старших классов.", "Yuqori sinflar uchun fizika."], "CC BY"),
  openstax("college-physics-2e", "College Physics 2e", "science", ["Motion, energy, electricity, light.", "Движение, энергия, электричество, свет.", "Harakat, energiya, elektr, yorug‘lik."]),
  openstax("chemistry-2e", "Chemistry 2e", "science", ["Atoms, reactions and calculations.", "Атомы, реакции и расчёты.", "Atomlar, reaksiyalar va hisob-kitoblar."]),
  openstax("concepts-biology", "Concepts of Biology", "science", ["The main ideas of biology in one volume.", "Главные идеи биологии в одном томе.", "Biologiyaning asosiy g‘oyalari bitta kitobda."]),
  openstax("biology-2e", "Biology 2e", "science", ["A detailed course, from the cell to nature.", "Подробный курс, от клетки до природы.", "Hujayradan tabiatgacha batafsil kurs."]),
  openstax("astronomy-2e", "Astronomy 2e", "science", ["The planets, stars and galaxies.", "Планеты, звёзды и галактики.", "Sayyoralar, yulduzlar va galaktikalar."]),
  openstax("world-history-volume-1", "World History, volume 1", "science", ["From the first people to 1500.", "От первых людей до 1500 года.", "Ilk odamlardan 1500-yilgacha."]),
  openstax("world-history-volume-2", "World History, volume 2", "science", ["From 1400 to our days.", "С 1400 года до наших дней.", "1400-yildan bugungi kungacha."]),

  openstax("college-success", "College Success", "life", ["How to study, plan time and prepare for exams.", "Как учиться, планировать время и готовиться к экзаменам.", "Qanday o‘qish, vaqtni rejalash va imtihonga tayyorlanish."]),
  openstax("writing-guide", "Writing Guide with Handbook", "life", ["How to write essays and articles in English.", "Как писать эссе и статьи на английском.", "Ingliz tilida esse va maqola yozish."]),
  openstax("psychology-2e", "Psychology 2e", "life", ["Memory, habits, feelings and behaviour.", "Память, привычки, чувства и поведение.", "Xotira, odatlar, his-tuyg‘ular va xulq."]),
  openstax("introduction-sociology-3e", "Introduction to Sociology 3e", "life", ["How people live together.", "Как люди живут вместе.", "Odamlar birga qanday yashaydi."]),
  openstax("introduction-philosophy", "Introduction to Philosophy", "life", ["Big questions and how to argue about them.", "Большие вопросы и как о них спорить.", "Katta savollar va ular haqida qanday bahslashish."]),
  openstax("principles-economics-3e", "Principles of Economics 3e", "life", ["Prices, markets and money.", "Цены, рынки и деньги.", "Narxlar, bozorlar va pul."]),
  openstax("entrepreneurship", "Entrepreneurship", "life", ["From an idea to your own business.", "От идеи до своего дела.", "G‘oyadan o‘z ishingizgacha."]),

  gutenberg(21, "Aesop's Fables", "Aesop", "B1", ["Very short stories with animals and a lesson.", "Совсем короткие истории о животных с выводом.", "Hayvonlar haqida xulosali juda qisqa hikoyalar."]),
  gutenberg(2591, "Grimms' Fairy Tales", "Jacob and Wilhelm Grimm", "B1", ["Fairy tales that you already know.", "Сказки, которые вы уже знаете.", "Siz allaqachon biladigan ertaklar."]),
  gutenberg(55, "The Wonderful Wizard of Oz", "L. Frank Baum", "B1", ["A storm carries Dorothy to a magic country.", "Ураган уносит Дороти в волшебную страну.", "Bo‘ron Dorotini sehrli mamlakatga olib ketadi."]),
  gutenberg(902, "The Happy Prince", "Oscar Wilde", "B1–B2", ["Sad and beautiful tales for all ages.", "Грустные и красивые сказки для любого возраста.", "Har qanday yosh uchun g‘amgin va go‘zal ertaklar."]),
  gutenberg(11, "Alice's Adventures in Wonderland", "Lewis Carroll", "B2", ["A girl follows a rabbit, and logic breaks.", "Девочка идёт за кроликом, и логика ломается.", "Qizaloq quyon ortidan boradi va mantiq buziladi."]),
  gutenberg(16, "Peter Pan", "J. M. Barrie", "B2", ["A boy who does not want to grow up.", "Мальчик, который не хочет взрослеть.", "Ulg‘ayishni istamagan bola."]),
  gutenberg(1874, "The Railway Children", "E. Nesbit", "B2", ["Three children, a railway and a family secret.", "Трое детей, железная дорога и семейная тайна.", "Uch bola, temir yo‘l va oilaviy sir."]),
  gutenberg(113, "The Secret Garden", "Frances Hodgson Burnett", "B2", ["A lonely girl finds a locked garden.", "Одинокая девочка находит запертый сад.", "Yolg‘iz qiz yopiq bog‘ni topadi."]),
  gutenberg(236, "The Jungle Book", "Rudyard Kipling", "B2", ["Mowgli and other stories of the jungle.", "Маугли и другие истории джунглей.", "Maugli va jungli haqida boshqa hikoyalar."]),
  gutenberg(45, "Anne of Green Gables", "L. M. Montgomery", "B2", ["An orphan with a big imagination comes to a farm.", "Сирота с большим воображением попадает на ферму.", "Xayoli boy yetim qiz fermaga keladi."]),
  gutenberg(7256, "The Gift of the Magi", "O. Henry", "B2", ["A few pages about two presents.", "Несколько страниц о двух подарках.", "Ikki sovg‘a haqida bir necha sahifa."]),
  gutenberg(103, "Around the World in Eighty Days", "Jules Verne", "B2", ["A bet, a clock and a journey.", "Пари, часы и путешествие.", "Garov, soat va sayohat."]),
  gutenberg(74, "The Adventures of Tom Sawyer", "Mark Twain", "B2–C1", ["Tricks and adventures by a great river.", "Проделки и приключения у большой реки.", "Katta daryo bo‘yidagi sho‘xlik va sarguzashtlar."]),
  gutenberg(1661, "The Adventures of Sherlock Holmes", "Arthur Conan Doyle", "B2–C1", ["Twelve cases of the famous detective.", "Двенадцать дел знаменитого сыщика.", "Mashhur izquvarning o‘n ikkita ishi."]),
  gutenberg(120, "Treasure Island", "Robert Louis Stevenson", "B2–C1", ["A map, a ship and pirates.", "Карта, корабль и пираты.", "Xarita, kema va qaroqchilar."]),
  gutenberg(35, "The Time Machine", "H. G. Wells", "B2–C1", ["A scientist travels to the far future.", "Учёный отправляется в далёкое будущее.", "Olim uzoq kelajakka yo‘l oladi."]),
  gutenberg(215, "The Call of the Wild", "Jack London", "B2–C1", ["A dog in the cold North.", "Собака на холодном Севере.", "Sovuq Shimoldagi it."]),
  gutenberg(910, "White Fang", "Jack London", "B2–C1", ["A wolf learns to live with people.", "Волк учится жить с людьми.", "Bo‘ri odamlar bilan yashashni o‘rganadi."]),
  gutenberg(514, "Little Women", "Louisa May Alcott", "B2–C1", ["Four sisters grow up.", "Четыре сестры взрослеют.", "To‘rt opa-singil ulg‘ayadi."]),
  gutenberg(46, "A Christmas Carol", "Charles Dickens", "C1", ["One night changes a greedy man.", "Одна ночь меняет скупого человека.", "Bir kecha xasis odamni o‘zgartiradi."]),
  gutenberg(36, "The War of the Worlds", "H. G. Wells", "C1", ["Visitors from Mars are not friendly.", "Гости с Марса оказываются недружелюбными.", "Marsdan kelgan mehmonlar do‘stona emas."]),
  gutenberg(43, "Dr Jekyll and Mr Hyde", "Robert Louis Stevenson", "C1", ["What is hidden inside a respected doctor?", "Что скрыто внутри уважаемого доктора?", "Hurmatli doktor ichida nima yashiringan?"]),
  gutenberg(84, "Frankenstein", "Mary Shelley", "C1", ["A student creates life and runs away from it.", "Студент создаёт жизнь и бежит от неё.", "Talaba hayot yaratadi va undan qochadi."]),
  gutenberg(1342, "Pride and Prejudice", "Jane Austen", "C1", ["Clever talk, first impressions and love.", "Умные разговоры, первые впечатления и любовь.", "Aqlli suhbatlar, ilk taassurot va sevgi."]),
  gutenberg(829, "Gulliver's Travels", "Jonathan Swift", "C1–C2", ["Among tiny people, giants and strange scientists.", "Среди крошечных людей, великанов и странных учёных.", "Mitti odamlar, devlar va g‘alati olimlar orasida."]),
  gutenberg(2701, "Moby Dick", "Herman Melville", "C2", ["A captain hunts a white whale.", "Капитан охотится на белого кита.", "Kapitan oq kitni ovlaydi."]),
];
