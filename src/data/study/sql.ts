import type { Course } from "./types";

export const SQL: Course = {
  slug: "sql",
  language: "sql",
  title: ["Databases: SQL", "Базы данных: SQL", "Ma’lumotlar bazasi: SQL"],
  description: [
    "Ask a database questions and get exact answers. You practise on the tables of a small bookshop.",
    "Задавайте базе вопросы и получайте точные ответы. Практика на таблицах маленького книжного магазина.",
    "Bazaga savol bering va aniq javob oling. Mashq kichik kitob do‘koni jadvallarida.",
  ],
  units: [
    {
      title: ["Ask one table", "Спросить одну таблицу", "Bitta jadvaldan so‘rash"],
      lessons: [
        {
          slug: "select",
          title: ["Show me: SELECT", "Покажи: SELECT", "Ko‘rsat: SELECT"],
          goal: ["Take the columns you need from a table.", "Взять из таблицы нужные столбцы.", "Jadvaldan kerakli ustunlarni olish."],
          blocks: [
            { p: [
              "A database keeps information in tables. A row is one thing (a book), a column is one property (a price). Almost every site has a database behind it, this one too.\nThe language for talking to it is SQL. It's more than fifty years old and works nearly the same everywhere.",
              "База данных хранит информацию в таблицах. Строка это одна вещь (книга), столбец это одно свойство (цена). Почти за каждым сайтом стоит база, и за этим тоже.\nЯзык для разговора с ней называется SQL. Ему больше пятидесяти лет, и он почти одинаков везде.",
              "Ma’lumotlar bazasi axborotni jadvallarda saqlaydi. Qator bitta narsa (kitob), ustun bitta xossa (narx). Deyarli har sayt ortida baza bor, bunda ham.\nU bilan gaplashish tili SQL. Unga ellik yildan oshgan va u hamma joyda deyarli bir xil.",
            ] },
            { code: "SELECT title, price FROM books;" },
            { p: [
              "Read it aloud: \"choose the title and the price from books\". A star means all columns.\nWords of the language are usually written in capital letters, though the database doesn't mind small ones.",
              "Прочитайте вслух: «выбери название и цену из книг». Звёздочка значит «все столбцы».\nСлова языка обычно пишут заглавными буквами, хотя базе это всё равно.",
              "Ovoz chiqarib o‘qing: «kitoblardan nom va narxni tanla». Yulduzcha barcha ustunlarni bildiradi.\nTil so‘zlari odatda bosh harfda yoziladi, baza uchun farqi yo‘q.",
            ] },
            { code: "SELECT * FROM customers;" },
            { p: [
              "You can calculate in a query and give the new column a name with `AS`. `DISTINCT` removes repeats.",
              "В запросе можно считать, а новому столбцу дать имя через `AS`. `DISTINCT` убирает повторы.",
              "So‘rovda hisoblash va yangi ustunga `AS` bilan nom berish mumkin. `DISTINCT` takrorlarni olib tashlaydi.",
            ] },
            { code: "SELECT title, price * stock AS value FROM books;\n-- only the last table is shown, so run them one by one\n-- SELECT DISTINCT genre FROM books;" },
          ],
          checks: [
            { kind: "choice", q: ["What is a row in the table books?", "Что такое строка в таблице books?", "books jadvalida qator nima?"], options: [["one book", "одна книга", "bitta kitob"], ["all the prices", "все цены", "barcha narxlar"], ["the name of the table", "имя таблицы", "jadval nomi"], ["one letter", "одна буква", "bitta harf"]], why: ["Columns are properties, rows are things.", "Столбцы это свойства, строки это вещи.", "Ustunlar xossa, qatorlar narsa."] },
            { kind: "sql", q: ["Show the name and the city of all customers.", "Покажите имя и город всех покупателей.", "Barcha mijozlarning ismi va shahrini ko‘rsating."], start: "", solution: "SELECT name, city FROM customers;", hint: ["SELECT two columns, separated by a comma, FROM customers.", "SELECT два столбца через запятую FROM customers.", "SELECT vergul bilan ikki ustun FROM customers."] },
            { kind: "sql", q: ["Show each city from customers only once.", "Покажите каждый город из customers только один раз.", "customers dagi har shaharni faqat bir marta ko‘rsating."], start: "SELECT ", solution: "SELECT DISTINCT city FROM customers;", hint: ["The word DISTINCT stands right after SELECT.", "Слово DISTINCT стоит сразу после SELECT.", "DISTINCT so‘zi darhol SELECT dan keyin turadi."] },
          ],
        },
        {
          slug: "where",
          title: ["Only those that …: WHERE", "Только те, у которых: WHERE", "Faqat shundaylari: WHERE"],
          goal: ["Choose rows by a condition.", "Выбирать строки по условию.", "Qatorlarni shart bo‘yicha tanlash."],
          blocks: [
            { p: [
              "`WHERE` leaves only the rows for which the condition is true. Numbers are written as they are, texts in single quotes.\nSigns: `=`  `<>` (not equal)  `<`  `>`  `<=`  `>=`.",
              "`WHERE` оставляет только строки, для которых условие верно. Числа пишут как есть, тексты в одинарных кавычках.\nЗнаки: `=`  `<>` (не равно)  `<`  `>`  `<=`  `>=`.",
              "`WHERE` faqat sharti to‘g‘ri qatorlarni qoldiradi. Sonlar shundayligicha, matnlar bitta qo‘shtirnoqda yoziladi.\nBelgilar: `=`  `<>` (teng emas)  `<`  `>`  `<=`  `>=`.",
            ] },
            { code: "SELECT title, price\nFROM books\nWHERE genre = 'novel' AND price < 60000;" },
            { p: [
              "`AND`, `OR` and `NOT` work as in Python. When you mix AND with OR, put brackets.",
              "`AND`, `OR` и `NOT` работают как в Python. Смешиваете AND и OR: ставьте скобки.",
              "`AND`, `OR`, `NOT` Python’dagidek ishlaydi. AND va OR ni aralashtirsangiz, qavs qo‘ying.",
            ] },
            { code: "SELECT * FROM books\nWHERE (genre = 'science' OR genre = 'history')\n  AND stock > 5;" },
          ],
          checks: [
            { kind: "choice", q: ["Which condition is written correctly?", "Какое условие написано верно?", "Qaysi shart to‘g‘ri yozilgan?"], options: ["WHERE city = 'Tashkent'", "WHERE city = Tashkent", "WHERE city == Tashkent", "WHERE 'city' IS Tashkent"], why: ["A text is in single quotes, and one = is enough.", "Текст в одинарных кавычках, и достаточно одного =.", "Matn bitta qo‘shtirnoqda, bitta = yetarli."] },
            { kind: "sql", q: ["Show the titles of books that aren't in the shop (stock is 0).", "Покажите названия книг, которых нет в наличии (stock равен 0).", "Do‘konda yo‘q (stock 0 ga teng) kitoblar nomini ko‘rsating."], start: "", solution: "SELECT title FROM books WHERE stock = 0;", hint: ["SELECT title FROM books WHERE …", "SELECT title FROM books WHERE …", "SELECT title FROM books WHERE …"] },
            { kind: "sql", q: ["Show the title and price of novels (genre novel) that cost 60000 or more.", "Покажите название и цену романов (genre novel) от 60000 и дороже.", "Narxi 60000 va undan yuqori romanlarning (genre novel) nomi va narxini ko‘rsating."], start: "", solution: "SELECT title, price FROM books WHERE genre = 'novel' AND price >= 60000;", hint: ["Two conditions with AND: genre = 'novel', price >= 60000.", "Два условия через AND: genre = 'novel', price >= 60000.", "AND bilan ikki shart: genre = 'novel', price >= 60000."] },
          ],
        },
        {
          slug: "order-limit",
          title: ["In order: ORDER BY and LIMIT", "По порядку: ORDER BY и LIMIT", "Tartib bilan: ORDER BY va LIMIT"],
          goal: ["Sort and take the first few.", "Сортировать и брать первые несколько.", "Saralash va birinchilarini olish."],
          blocks: [
            { p: [
              "Without `ORDER BY` a database promises no order at all. `ASC` goes up (this is the default), `DESC` goes down.",
              "Без `ORDER BY` база не обещает никакого порядка. `ASC` идёт по возрастанию (так по умолчанию), `DESC` по убыванию.",
              "`ORDER BY` bo‘lmasa, baza hech qanday tartibni va’da qilmaydi. `ASC` o‘sish (odatdagi), `DESC` kamayish.",
            ] },
            { code: "SELECT title, price FROM books\nORDER BY price DESC\nLIMIT 3;" },
            { p: [
              "You can sort by several columns: first by the first one, and among equal rows by the second.",
              "Можно сортировать по нескольким столбцам: сначала по первому, а среди равных по второму.",
              "Bir necha ustun bo‘yicha saralash mumkin: avval birinchisi, tenglar orasida ikkinchisi bo‘yicha.",
            ] },
            { code: "SELECT genre, title, price FROM books\nORDER BY genre, price DESC;" },
          ],
          checks: [
            { kind: "choice", q: ["In what order do the parts of a query stand?", "В каком порядке стоят части запроса?", "So‘rov qismlari qanday tartibda turadi?"], options: ["SELECT, FROM, WHERE, ORDER BY, LIMIT", "SELECT, WHERE, FROM, LIMIT, ORDER BY", "FROM, SELECT, ORDER BY, WHERE, LIMIT", "SELECT, FROM, ORDER BY, WHERE, LIMIT"], why: ["First we choose the rows, then sort them, then cut.", "Сначала выбираем строки, потом сортируем, потом отрезаем.", "Avval qatorlarni tanlaymiz, keyin saralaymiz, keyin kesamiz."] },
            { kind: "sql", q: ["Show the titles of the two cheapest books, the cheapest first.", "Покажите названия двух самых дешёвых книг, начиная с самой дешёвой.", "Eng arzon ikki kitob nomini ko‘rsating, eng arzoni birinchi."], start: "", ordered: true, solution: "SELECT title FROM books ORDER BY price LIMIT 2;", hint: ["ORDER BY price goes up by itself. Then LIMIT 2.", "ORDER BY price сам идёт по возрастанию. Потом LIMIT 2.", "ORDER BY price o‘zi o‘sish bo‘yicha. Keyin LIMIT 2."] },
            { kind: "sql", q: ["Show the names of customers from A to Z.", "Покажите имена покупателей по алфавиту.", "Mijozlar ismini alifbo tartibida ko‘rsating."], start: "", ordered: true, solution: "SELECT name FROM customers ORDER BY name;", hint: ["Texts are sorted in the same way: ORDER BY name.", "Тексты сортируются так же: ORDER BY name.", "Matnlar ham shunday saralanadi: ORDER BY name."] },
          ],
        },
        {
          slug: "like-null",
          title: ["Search and emptiness: LIKE, IN, NULL", "Поиск и пустота: LIKE, IN, NULL", "Qidiruv va bo‘shliq: LIKE, IN, NULL"],
          goal: ["Search by a part of a text and find what is missing.", "Искать по части текста и находить пустоты.", "Matn bo‘lagi bo‘yicha qidirish va yo‘g‘ini topish."],
          blocks: [
            { p: [
              "`LIKE` compares with a pattern: `%` is any number of any characters, `_` is exactly one.\n`IN` checks a list, `BETWEEN` a range with both ends.",
              "`LIKE` сравнивает с шаблоном: `%` это сколько угодно любых знаков, `_` ровно один.\n`IN` проверяет список, `BETWEEN` промежуток вместе с краями.",
              "`LIKE` andoza bilan solishtiradi: `%` istalgancha belgi, `_` aynan bitta.\n`IN` ro‘yxatni, `BETWEEN` chetlari bilan oraliqni tekshiradi.",
            ] },
            { code: "SELECT title, genre, price FROM books\nWHERE title LIKE 'The %'\n   OR genre IN ('cooking', 'science')\n   OR price BETWEEN 65000 AND 72000;" },
            { p: [
              "An empty cell is `NULL`. It isn't zero and isn't an empty text: it's \"unknown\". That is why it can't be compared with `=`. We write `IS NULL` or `IS NOT NULL`.",
              "Пустая ячейка это `NULL`. Это не ноль и не пустой текст, а «неизвестно». Поэтому через `=` её не сравнить. Пишут `IS NULL` или `IS NOT NULL`.",
              "Bo‘sh katak `NULL`. Bu nol ham, bo‘sh matn ham emas, «noma’lum». Shuning uchun `=` bilan solishtirib bo‘lmaydi. `IS NULL` yoki `IS NOT NULL` yoziladi.",
            ] },
            { code: "SELECT name, phone FROM customers WHERE phone IS NOT NULL;" },
          ],
          checks: [
            { kind: "choice", q: ["Why does WHERE phone = NULL find nothing?", "Почему WHERE phone = NULL ничего не находит?", "Nega WHERE phone = NULL hech narsa topmaydi?"], options: [["Unknown isn't equal to anything, even to unknown.", "Неизвестное ничему не равно, даже неизвестному.", "Noma’lum hech narsaga teng emas, hatto noma’lumga ham."], ["NULL is written in small letters.", "NULL пишут маленькими буквами.", "NULL kichik harfda yoziladi."], ["Quotes are missing.", "Не хватает кавычек.", "Qo‘shtirnoq yetishmaydi."], ["All customers have a phone.", "У всех есть телефон.", "Hammaning telefoni bor."]], why: ["For this there is IS NULL.", "Для этого есть IS NULL.", "Buning uchun IS NULL bor."] },
            { kind: "sql", q: ["Show the names of customers without a phone.", "Покажите имена покупателей без телефона.", "Telefoni yo‘q mijozlar ismini ko‘rsating."], start: "", solution: "SELECT name FROM customers WHERE phone IS NULL;", hint: ["WHERE phone IS NULL", "WHERE phone IS NULL", "WHERE phone IS NULL"] },
            { kind: "sql", q: ["Find the titles in which there is the word Star (at any place).", "Найдите названия, в которых есть Star (в любом месте).", "Ichida Star bor (istalgan joyda) nomlarni toping."], start: "", solution: "SELECT title FROM books WHERE title LIKE '%Star%';", hint: ["% on both sides: '%Star%'", "% с двух сторон: '%Star%'", "Ikki tomonda %: '%Star%'"] },
          ],
        },
      ],
    },
    {
      title: ["Count", "Считать", "Hisoblash"],
      lessons: [
        {
          slug: "aggregates",
          title: ["How many and how much", "Сколько и на сколько", "Nechta va qancha"],
          goal: ["Turn many rows into one number.", "Превратить много строк в одно число.", "Ko‘p qatorni bitta songa aylantirish."],
          blocks: [
            { p: [
              "Five functions look at a whole column: `COUNT`, `SUM`, `AVG` (the average), `MIN`, `MAX`.\n`COUNT(*)` counts rows, `COUNT(phone)` only those in which the phone isn't empty.",
              "Пять функций смотрят на столбец целиком: `COUNT`, `SUM`, `AVG` (среднее), `MIN`, `MAX`.\n`COUNT(*)` считает строки, `COUNT(phone)` только те, где телефон не пустой.",
              "Besh funksiya butun ustunga qaraydi: `COUNT`, `SUM`, `AVG` (o‘rtacha), `MIN`, `MAX`.\n`COUNT(*)` qatorlarni, `COUNT(phone)` faqat telefoni bo‘sh bo‘lmaganlarni sanaydi.",
            ] },
            { code: "SELECT COUNT(*) AS books,\n       SUM(stock) AS copies,\n       ROUND(AVG(price)) AS average_price,\n       MIN(price) AS cheapest\nFROM books;" },
            { p: [
              "`WHERE` works before the counting, so you can count only a part.",
              "`WHERE` срабатывает до подсчёта, поэтому можно посчитать только часть.",
              "`WHERE` sanashdan oldin ishlaydi, shuning uchun faqat bir qismini sanash mumkin.",
            ] },
            { code: "SELECT COUNT(*) FROM customers WHERE city = 'Tashkent';" },
          ],
          checks: [
            { kind: "choice", q: ["There are 5 customers, 2 of them have no phone. What is COUNT(phone)?", "Покупателей 5, у двоих нет телефона. Чему равен COUNT(phone)?", "5 mijozdan 2 tasida telefon yo‘q. COUNT(phone) nechta?"], options: ["3", "5", "2", "NULL"], why: ["Empty cells aren't counted.", "Пустые ячейки не считаются.", "Bo‘sh kataklar sanalmaydi."] },
            { kind: "sql", q: ["How much is the whole stock worth: the sum of price · stock over all books?", "Сколько стоит весь склад: сумма price · stock по всем книгам?", "Butun ombor qancha turadi: barcha kitoblar bo‘yicha price · stock yig‘indisi?"], start: "", solution: "SELECT SUM(price * stock) FROM books;", hint: ["You can multiply inside: SUM(price * stock)", "Умножать можно внутри: SUM(price * stock)", "Ichida ko‘paytirish mumkin: SUM(price * stock)"] },
            { kind: "sql", q: ["Show the price of the most expensive novel.", "Покажите цену самого дорогого романа (novel).", "Eng qimmat roman (novel) narxini ko‘rsating."], start: "", solution: "SELECT MAX(price) FROM books WHERE genre = 'novel';", hint: ["MAX(price) with WHERE genre = 'novel'", "MAX(price) и WHERE genre = 'novel'", "MAX(price) va WHERE genre = 'novel'"] },
          ],
        },
        {
          slug: "group-by",
          title: ["For each: GROUP BY", "По каждому: GROUP BY", "Har biri bo‘yicha: GROUP BY"],
          goal: ["Count separately for each group.", "Считать отдельно по группам.", "Har guruh uchun alohida hisoblash."],
          blocks: [
            { p: [
              "If a task says \"for each genre\" or \"by city\", you need `GROUP BY`. It puts rows with the same value into piles, and the functions count each pile separately.",
              "Если в задаче есть «для каждого жанра» или «по городам», нужен `GROUP BY`. Он раскладывает строки с одинаковым значением по кучкам, а функции считают каждую кучку отдельно.",
              "Masalada «har janr uchun» yoki «shaharlar bo‘yicha» bo‘lsa, `GROUP BY` kerak. U bir xil qiymatli qatorlarni to‘plamlarga ajratadi, funksiyalar har birini alohida hisoblaydi.",
            ] },
            { code: "SELECT genre, COUNT(*) AS books, AVG(price) AS average\nFROM books\nGROUP BY genre\nORDER BY books DESC;" },
            { note: [
              "After SELECT there may stand only what is in GROUP BY, and functions. \"The title of a genre\" makes no sense: there are many titles in it.",
              "После SELECT могут стоять только то, что есть в GROUP BY, и функции. «Название у жанра» бессмысленно: названий в нём много.",
              "SELECT dan keyin faqat GROUP BY dagi narsa va funksiyalar turishi mumkin. «Janrning nomi» ma’nosiz: unda ko‘p nom bor.",
            ] },
          ],
          checks: [
            { kind: "sql", q: ["Show each city and the number of customers in it.", "Покажите каждый город и число покупателей в нём.", "Har shahar va undagi mijozlar sonini ko‘rsating."], start: "", solution: "SELECT city, COUNT(*) FROM customers GROUP BY city;", hint: ["SELECT city, COUNT(*) … GROUP BY city", "SELECT city, COUNT(*) … GROUP BY city", "SELECT city, COUNT(*) … GROUP BY city"] },
            { kind: "sql", q: ["From orders: for each book_id show how many copies were bought in all (the sum of amount).", "Из orders: для каждого book_id покажите, сколько экземпляров куплено всего (сумма amount).", "orders dan: har book_id uchun jami nechta nusxa sotib olinganini (amount yig‘indisi) ko‘rsating."], start: "", solution: "SELECT book_id, SUM(amount) FROM orders GROUP BY book_id;", hint: ["Not COUNT but SUM(amount): one order may have several copies.", "Не COUNT, а SUM(amount): в одном заказе бывает несколько экземпляров.", "COUNT emas, SUM(amount): bitta buyurtmada bir necha nusxa bo‘ladi."] },
          ],
        },
        {
          slug: "having",
          title: ["A condition for groups: HAVING", "Условие для групп: HAVING", "Guruhlar uchun shart: HAVING"],
          goal: ["Choose among the groups.", "Выбирать среди групп.", "Guruhlar orasidan tanlash."],
          blocks: [
            { p: [
              "`WHERE` looks at rows before they are put into piles. `HAVING` looks at the finished piles, so counts and sums are allowed in it.",
              "`WHERE` смотрит на строки до того, как их разложили по кучкам. `HAVING` смотрит на готовые кучки, поэтому в нём можно писать суммы и количества.",
              "`WHERE` qatorlarga to‘plamga ajratishdan oldin qaraydi. `HAVING` tayyor to‘plamlarga qaraydi, shuning uchun unda yig‘indi va son yozish mumkin.",
            ] },
            { code: "SELECT genre, COUNT(*) AS books\nFROM books\nWHERE stock > 0          -- first: only those in the shop\nGROUP BY genre\nHAVING COUNT(*) >= 2;    -- then: only large genres" },
          ],
          checks: [
            { kind: "choice", q: ["Where do you write \"only books dearer than 50000\", and where \"only genres with more than 3 books\"?", "Где писать «только книги дороже 50000», а где «только жанры, где больше 3 книг»?", "«Faqat 50000 dan qimmat kitoblar» va «faqat 3 tadan ko‘p kitobli janrlar» qayerda yoziladi?"], options: [["WHERE, then HAVING", "WHERE, потом HAVING", "WHERE, keyin HAVING"], ["HAVING, then WHERE", "HAVING, потом WHERE", "HAVING, keyin WHERE"], ["both in WHERE", "оба в WHERE", "ikkalasi WHERE da"], ["both in ORDER BY", "оба в ORDER BY", "ikkalasi ORDER BY da"]], why: ["The price belongs to one row, the number of books to a group.", "Цена есть у одной строки, а количество книг у группы.", "Narx bitta qatorniki, kitoblar soni guruhniki."] },
            { kind: "sql", q: ["Show the customer_id of those who have made at least 2 orders, and the number of orders.", "Покажите customer_id тех, кто сделал хотя бы 2 заказа, и число заказов.", "Kamida 2 buyurtma qilganlarning customer_id si va buyurtmalar sonini ko‘rsating."], start: "", solution: "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2;", hint: ["GROUP BY customer_id, then HAVING COUNT(*) >= 2", "GROUP BY customer_id, потом HAVING COUNT(*) >= 2", "GROUP BY customer_id, keyin HAVING COUNT(*) >= 2"] },
          ],
        },
      ],
    },
    {
      title: ["Join tables", "Соединять таблицы", "Jadvallarni birlashtirish"],
      lessons: [
        {
          slug: "join",
          title: ["Two tables at once: JOIN", "Две таблицы сразу: JOIN", "Bir vaqtda ikki jadval: JOIN"],
          goal: ["Follow a number to the row it points to.", "Пройти по номеру к строке, на которую он указывает.", "Raqam ko‘rsatgan qatorga borish."],
          blocks: [
            { p: [
              "In orders there are only numbers: customer 1, book 3. That's on purpose: if Aziza changes her phone, we correct one row, not a hundred orders.\n`JOIN` puts the rows together, and `ON` says how they fit.",
              "В orders только номера: покупатель 1, книга 3. Так сделано нарочно: если Азиза сменит телефон, мы исправим одну строку, а не сто заказов.\n`JOIN` складывает строки вместе, а `ON` говорит, как они подходят друг к другу.",
              "orders da faqat raqamlar: mijoz 1, kitob 3. Bu ataylab: Aziza telefonini almashtirsa, yuzta buyurtmani emas, bitta qatorni to‘g‘rilaymiz.\n`JOIN` qatorlarni birlashtiradi, `ON` ular qanday mos kelishini aytadi.",
            ] },
            { code: "SELECT customers.name, orders.day, orders.amount\nFROM orders\nJOIN customers ON customers.id = orders.customer_id;" },
            { p: [
              "Tables can have short names, and more tables can be joined one after another.",
              "Таблицам можно дать короткие имена, а присоединять их можно одну за другой.",
              "Jadvallarga qisqa nom berish va ularni birin-ketin qo‘shish mumkin.",
            ] },
            { code: "SELECT c.name, b.title, o.amount * b.price AS paid\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nJOIN books b ON b.id = o.book_id\nORDER BY paid DESC;" },
          ],
          checks: [
            { kind: "choice", q: ["Why isn't the name of the customer kept in orders?", "Почему имя покупателя не хранят прямо в orders?", "Nega mijoz ismi to‘g‘ridan-to‘g‘ri orders da saqlanmaydi?"], options: [["So that it is in one place and is corrected once.", "Чтобы оно было в одном месте и исправлялось один раз.", "Bitta joyda turishi va bir marta to‘g‘rilanishi uchun."], ["Texts aren't allowed there.", "Тексты там запрещены.", "U yerda matn taqiqlangan."], ["Numbers look nicer.", "Числа красивее.", "Raqamlar chiroyliroq."], ["Names are secret.", "Имена секретны.", "Ismlar maxfiy."]], why: ["A repeated piece of information sooner or later begins to contradict itself.", "Повторённые сведения рано или поздно начинают противоречить друг другу.", "Takrorlangan ma’lumot ertami-kechmi o‘ziga zid bo‘lib qoladi."] },
            { kind: "sql", q: ["Show the day of each order and the title of the book.", "Покажите день каждого заказа и название книги.", "Har buyurtma kuni va kitob nomini ko‘rsating."], start: "SELECT \nFROM orders\nJOIN books ON ", solution: "SELECT orders.day, books.title FROM orders JOIN books ON books.id = orders.book_id;", hint: ["ON books.id = orders.book_id", "ON books.id = orders.book_id", "ON books.id = orders.book_id"] },
            { kind: "sql", q: ["Show the titles of the books that Aziza has bought.", "Покажите названия книг, которые купила Aziza.", "Aziza sotib olgan kitoblar nomini ko‘rsating."], start: "", solution: "SELECT b.title FROM orders o JOIN books b ON b.id = o.book_id JOIN customers c ON c.id = o.customer_id WHERE c.name = 'Aziza';", hint: ["Join all three tables, then WHERE customers.name = 'Aziza'.", "Соедините все три таблицы, потом WHERE customers.name = 'Aziza'.", "Uchala jadvalni birlashtiring, keyin WHERE customers.name = 'Aziza'."] },
          ],
        },
        {
          slug: "left-join",
          title: ["Those who have nothing: LEFT JOIN", "Те, у кого ничего нет: LEFT JOIN", "Hech narsasi yo‘qlar: LEFT JOIN"],
          goal: ["Not lose rows without a pair.", "Не терять строки без пары.", "Juftsiz qatorlarni yo‘qotmaslik."],
          blocks: [
            { p: [
              "An ordinary JOIN shows only rows that have found a pair. Nodira hasn't ordered anything, so she disappears.\n`LEFT JOIN` keeps all the rows of the left table and puts `NULL` where there is no pair.",
              "Обычный JOIN показывает только строки, которые нашли пару. Nodira ничего не заказала, и она пропадает.\n`LEFT JOIN` сохраняет все строки левой таблицы, а где пары нет, ставит `NULL`.",
              "Oddiy JOIN faqat juftini topgan qatorlarni ko‘rsatadi. Nodira hech narsa buyurtma qilmagan, shuning uchun yo‘qoladi.\n`LEFT JOIN` chap jadvalning barcha qatorini saqlaydi, jufti yo‘q joyga `NULL` qo‘yadi.",
            ] },
            { code: "SELECT c.name, o.id AS order_number\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nORDER BY c.name;" },
            { p: [
              "Two favourite uses. Count, including zeros: `COUNT(o.id)`, not `COUNT(*)`. And find those without a pair: `WHERE o.id IS NULL`.",
              "Два любимых применения. Посчитать вместе с нулями: `COUNT(o.id)`, а не `COUNT(*)`. И найти тех, у кого пары нет: `WHERE o.id IS NULL`.",
              "Ikki sevimli qo‘llanishi. Nollari bilan sanash: `COUNT(*)` emas, `COUNT(o.id)`. Va juftsizlarni topish: `WHERE o.id IS NULL`.",
            ] },
            { code: "SELECT c.name, COUNT(o.id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id;" },
          ],
          checks: [
            { kind: "sql", q: ["Show the names of customers who have never ordered anything.", "Покажите имена покупателей, которые ни разу ничего не заказали.", "Hech qachon buyurtma qilmagan mijozlar ismini ko‘rsating."], start: "", solution: "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;", hint: ["LEFT JOIN orders, then WHERE orders.id IS NULL.", "LEFT JOIN orders, потом WHERE orders.id IS NULL.", "LEFT JOIN orders, keyin WHERE orders.id IS NULL."] },
            { kind: "sql", q: ["Show the title of each book and how many times it was ordered (the number of orders, with zeros).", "Покажите название каждой книги и сколько раз её заказывали (число заказов, вместе с нулями).", "Har kitob nomi va necha marta buyurtma qilinganini (nollari bilan) ko‘rsating."], start: "", solution: "SELECT b.title, COUNT(o.id) FROM books b LEFT JOIN orders o ON o.book_id = b.id GROUP BY b.id;", hint: ["Begin with books, LEFT JOIN orders, GROUP BY books.id, count orders.id.", "Начните с books, LEFT JOIN orders, GROUP BY books.id, считайте orders.id.", "books dan boshlang, LEFT JOIN orders, GROUP BY books.id, orders.id ni sanang."] },
          ],
        },
      ],
    },
    {
      title: ["Build and change", "Создавать и менять", "Yaratish va o‘zgartirish"],
      lessons: [
        {
          slug: "create-table",
          title: ["Your own table", "Своя таблица", "O‘z jadvalingiz"],
          goal: ["Describe columns so that nonsense can't get in.", "Описать столбцы так, чтобы чепуха не прошла.", "Bema’ni narsa kirmaydigan qilib ustunlarni tasvirlash."],
          blocks: [
            { p: [
              "`CREATE TABLE` gives each column a type: `INTEGER`, `TEXT`, `REAL`. And rules:\n`PRIMARY KEY`: the number by which a row is known, it never repeats;\n`NOT NULL`: may not be empty;\n`UNIQUE`: may not repeat;\n`REFERENCES`: must exist in another table.",
              "`CREATE TABLE` даёт каждому столбцу тип: `INTEGER`, `TEXT`, `REAL`. И правила:\n`PRIMARY KEY`: номер, по которому узнают строку, он не повторяется;\n`NOT NULL`: нельзя оставить пустым;\n`UNIQUE`: нельзя повторить;\n`REFERENCES`: должно существовать в другой таблице.",
              "`CREATE TABLE` har ustunga tur beradi: `INTEGER`, `TEXT`, `REAL`. Va qoidalar:\n`PRIMARY KEY`: qator taniladigan raqam, takrorlanmaydi;\n`NOT NULL`: bo‘sh bo‘lmaydi;\n`UNIQUE`: takrorlanmaydi;\n`REFERENCES`: boshqa jadvalda mavjud bo‘lishi shart.",
            ] },
            { code: "CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  book_id INTEGER NOT NULL REFERENCES books(id),\n  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),\n  text TEXT\n);\n\nINSERT INTO reviews (book_id, stars, text)\nVALUES (3, 5, 'Read it in one night');\n\nSELECT * FROM reviews;" },
            { p: [
              "Try to put in 9 stars or a review of book 99, and the database will refuse. A rule in the database protects better than a rule in the program: nobody can get round it.",
              "Попробуйте поставить 9 звёзд или отзыв на книгу 99, и база откажет. Правило в базе защищает надёжнее правила в программе: его никто не обойдёт.",
              "9 yulduz yoki 99-kitobga fikr qo‘shib ko‘ring, baza rad etadi. Bazadagi qoida dasturdagisidan ishonchli: uni hech kim aylanib o‘tolmaydi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which column is the best PRIMARY KEY for a table of pupils?", "Какой столбец лучше сделать PRIMARY KEY в таблице учеников?", "O‘quvchilar jadvalida qaysi ustun PRIMARY KEY uchun eng yaxshi?"], options: [["a special number id", "отдельный номер id", "alohida id raqami"], ["the name", "имя", "ism"], ["the birthday", "день рождения", "tug‘ilgan kun"], ["the class", "класс", "sinf"]], why: ["Names, birthdays and classes repeat, and they can change.", "Имена, даты и классы повторяются и могут меняться.", "Ism, sana va sinf takrorlanadi va o‘zgarishi mumkin."] },
            { kind: "sql", q: ["Create a table genres with the columns id (INTEGER PRIMARY KEY) and name (TEXT, not empty, no repeats). Add one genre: poetry.", "Создайте таблицу genres со столбцами id (INTEGER PRIMARY KEY) и name (TEXT, не пустой, без повторов). Добавьте один жанр: poetry.", "id (INTEGER PRIMARY KEY) va name (TEXT, bo‘sh emas, takrorsiz) ustunli genres jadvalini yarating. Bitta janr qo‘shing: poetry."], start: "CREATE TABLE genres (\n  \n);\n", after: "SELECT g.id, g.name, (SELECT COUNT(*) FROM pragma_table_info('genres') WHERE name IN ('id', 'name') AND (pk = 1 OR \"notnull\" = 1)) AS rules, (SELECT COUNT(*) FROM pragma_index_list('genres') WHERE \"unique\" = 1) AS uniq FROM genres g", solution: "CREATE TABLE genres (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\nINSERT INTO genres (name) VALUES ('poetry');", hint: ["name TEXT NOT NULL UNIQUE. Then INSERT INTO genres (name) VALUES ('poetry');", "name TEXT NOT NULL UNIQUE. Потом INSERT INTO genres (name) VALUES ('poetry');", "name TEXT NOT NULL UNIQUE. Keyin INSERT INTO genres (name) VALUES ('poetry');"] },
          ],
        },
        {
          slug: "change-data",
          title: ["Add, correct, delete", "Добавить, исправить, удалить", "Qo‘shish, tuzatish, o‘chirish"],
          goal: ["Change data without an accident.", "Менять данные без аварий.", "Ma’lumotni falokatsiz o‘zgartirish."],
          blocks: [
            { code: "INSERT INTO books (title, genre, price, stock)\nVALUES ('Night Train to Nukus', 'novel', 58000, 10);\n\nUPDATE books SET price = price * 1.1 WHERE genre = 'novel';\n\nDELETE FROM books WHERE id = 4;\n\nSELECT * FROM books;" },
            { p: [
              "`UPDATE` and `DELETE` without `WHERE` change the whole table. There is no \"undo\". Professionals have a habit: first a `SELECT` with the same `WHERE`, to see whom it touches, and only then the change.\n\nOn this page nothing can be spoiled: every run gets a new copy of the shop.",
              "`UPDATE` и `DELETE` без `WHERE` меняют всю таблицу. Кнопки «отменить» нет. У профессионалов есть привычка: сначала `SELECT` с тем же `WHERE`, чтобы увидеть, кого это коснётся, и только потом изменение.\n\nНа этой странице испортить ничего нельзя: каждый запуск получает новую копию магазина.",
              "`WHERE` siz `UPDATE` va `DELETE` butun jadvalni o‘zgartiradi. «Bekor qilish» yo‘q. Professionallarning odati bor: avval xuddi shu `WHERE` bilan `SELECT`, kimga tegishini ko‘rish, keyingina o‘zgartirish.\n\nBu sahifada hech narsani buzib bo‘lmaydi: har ishga tushirish do‘konning yangi nusxasini oladi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What does DELETE FROM orders; do?", "Что сделает DELETE FROM orders;?", "DELETE FROM orders; nima qiladi?"], options: [["deletes all orders", "удалит все заказы", "barcha buyurtmani o‘chiradi"], ["deletes the last order", "удалит последний заказ", "oxirgi buyurtmani o‘chiradi"], ["does nothing", "ничего", "hech narsa"], ["asks which one to delete", "спросит, какой удалить", "qaysi birini o‘chirishni so‘raydi"]], why: ["Without WHERE it concerns every row.", "Без WHERE это касается каждой строки.", "WHERE bo‘lmasa, har qatorga tegishli."] },
            { kind: "sql", q: ["Timur has got a phone: 912345678. Write it into the table (his id is 2).", "У Тимура появился телефон: 912345678. Запишите его в таблицу (его id равен 2).", "Timurda telefon paydo bo‘ldi: 912345678. Uni jadvalga yozing (uning id si 2)."], start: "", after: "SELECT * FROM customers", solution: "UPDATE customers SET phone = '912345678' WHERE id = 2;", hint: ["UPDATE customers SET phone = '…' WHERE id = 2. The phone is a text here, so use quotes.", "UPDATE customers SET phone = '…' WHERE id = 2. Телефон здесь текст, поэтому в кавычках.", "UPDATE customers SET phone = '…' WHERE id = 2. Telefon bu yerda matn, qo‘shtirnoqda."] },
            { kind: "sql", q: ["A sale: make all books of the genre science cheaper by 10000.", "Распродажа: сделайте все книги жанра science дешевле на 10000.", "Chegirma: science janridagi barcha kitoblarni 10000 ga arzonlashtiring."], start: "", after: "SELECT id, price FROM books", solution: "UPDATE books SET price = price - 10000 WHERE genre = 'science';", hint: ["SET price = price - 10000", "SET price = price - 10000", "SET price = price - 10000"] },
          ],
        },
        {
          slug: "transactions-indexes",
          title: ["Safe and fast", "Надёжно и быстро", "Ishonchli va tez"],
          goal: ["Know what transactions and indexes are for.", "Знать, зачем нужны транзакции и индексы.", "Tranzaksiya va indekslar nima uchun kerakligini bilish."],
          blocks: [
            { p: [
              "A purchase is two changes: take a book from the stock and write down the order. What if the electricity goes off in between? A transaction makes them one: either both happen or neither.",
              "Покупка это два изменения: снять книгу со склада и записать заказ. А если между ними отключат свет? Транзакция делает их одним целым: либо произойдёт всё, либо ничего.",
              "Xarid ikki o‘zgarish: ombordan kitobni ayirish va buyurtmani yozish. Orada chiroq o‘chsa-chi? Tranzaksiya ularni bitta qiladi: yo hammasi, yo hech biri.",
            ] },
            { code: "BEGIN;\nUPDATE books SET stock = stock - 1 WHERE id = 2;\nINSERT INTO orders (customer_id, book_id, amount, day)\nVALUES (5, 2, 1, '2026-12-26');\nCOMMIT;      -- write ROLLBACK here, and nothing will have changed\n\nSELECT stock FROM books WHERE id = 2;" },
            { p: [
              "An index is like the one at the end of a textbook: instead of leafing through a million rows, the database opens the right page. Make one for the columns by which you often search. But don't make them for everything: each index must be kept up at every change.",
              "Индекс похож на указатель в конце учебника: вместо того чтобы листать миллион строк, база открывает нужную страницу. Создавайте его для столбцов, по которым часто ищете. Но не для всех подряд: каждый индекс обновляется при каждом изменении.",
              "Indeks darslik oxiridagi ko‘rsatkichga o‘xshaydi: million qatorni varaqlash o‘rniga baza kerakli sahifani ochadi. Tez-tez qidiriladigan ustunlarga yarating. Hammasiga emas: har indeks har o‘zgarishda yangilanadi.",
            ] },
            { code: "CREATE INDEX orders_by_customer ON orders(customer_id);\nSELECT * FROM orders WHERE customer_id = 1;" },
            { p: [
              "And how does a program use all this? In Python: `db.execute(\"SELECT * FROM books WHERE price < ?\", (limit,))`. The value goes separately in place of the question mark. You know why from the security course.",
              "А как всем этим пользуется программа? В Python так: `db.execute(\"SELECT * FROM books WHERE price < ?\", (limit,))`. Значение передаётся отдельно, на место вопросительного знака. Почему, вы знаете из курса безопасности.",
              "Dastur bulardan qanday foydalanadi? Python’da: `db.execute(\"SELECT * FROM books WHERE price < ?\", (limit,))`. Qiymat so‘roq belgisi o‘rniga alohida beriladi. Sababini xavfsizlik kursidan bilasiz.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Money goes from one account to another. Why is a transaction necessary?", "Деньги переводят с одного счёта на другой. Зачем нужна транзакция?", "Pul bir hisobdan boshqasiga o‘tkaziladi. Tranzaksiya nega kerak?"], options: [["so that the money can't leave one and not reach the other", "чтобы деньги не ушли с одного, не дойдя до другого", "pul biridan chiqib, ikkinchisiga yetmay qolmasligi uchun"], ["to make it faster", "чтобы было быстрее", "tezroq bo‘lishi uchun"], ["to hide the sum", "чтобы скрыть сумму", "summani yashirish uchun"], ["to print a receipt", "чтобы напечатать чек", "chek chiqarish uchun"]], why: ["Both steps or none.", "Оба шага или ни одного.", "Ikkala qadam yoki hech biri."] },
            { kind: "sql", q: ["In one transaction: customer 5 buys 2 copies of book 7 on 2026-12-27. Take them from the stock and add the order.", "В одной транзакции: покупатель 5 покупает 2 экземпляра книги 7 в день 2026-12-27. Снимите их со склада и добавьте заказ.", "Bitta tranzaksiyada: 5-mijoz 2026-12-27 kuni 7-kitobdan 2 nusxa oladi. Ombordan ayiring va buyurtma qo‘shing."], start: "BEGIN;\n\nCOMMIT;", after: "SELECT stock, (SELECT SUM(amount) FROM orders WHERE customer_id = 5 AND book_id = 7 AND day = '2026-12-27') FROM books ORDER BY id", solution: "BEGIN;\nUPDATE books SET stock = stock - 2 WHERE id = 7;\nINSERT INTO orders (customer_id, book_id, amount, day) VALUES (5, 7, 2, '2026-12-27');\nCOMMIT;", hint: ["Between BEGIN and COMMIT: an UPDATE of books (stock - 2) and an INSERT into orders.", "Между BEGIN и COMMIT: UPDATE для books (stock - 2) и INSERT в orders.", "BEGIN va COMMIT orasida: books uchun UPDATE (stock - 2) va orders ga INSERT."] },
          ],
        },
      ],
    },
  ],
};
