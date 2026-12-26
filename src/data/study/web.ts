import type { Course } from "./types";

export const WEB: Course = {
  slug: "web",
  language: "page",
  title: ["Websites: HTML, CSS, JavaScript", "Сайты: HTML, CSS, JavaScript", "Saytlar: HTML, CSS, JavaScript"],
  description: [
    "Build pages, make them beautiful and bring them to life. You see the result at once.",
    "Собирайте страницы, делайте их красивыми и живыми. Результат видно сразу.",
    "Sahifa yarating, chiroyli qiling va jonlantiring. Natija darhol ko‘rinadi.",
  ],
  units: [
    {
      title: ["HTML: the skeleton", "HTML: скелет страницы", "HTML: sahifa skeleti"],
      lessons: [
        {
          slug: "tags",
          title: ["Tags", "Теги", "Teglar"],
          goal: ["Write your first page.", "Написать первую страницу.", "Birinchi sahifani yozish."],
          blocks: [
            { p: [
              "HTML describes what is on a page. We wrap each piece in a tag: an opening one, `<p>`, and a closing one with a slash, `</p>`.",
              "HTML описывает, что есть на странице. Каждый кусочек мы заворачиваем в тег: открывающий `<p>` и закрывающий со слешем `</p>`.",
              "HTML sahifada nima borligini tasvirlaydi. Har bo‘lakni tegga o‘raymiz: ochuvchi `<p>` va chiziqli yopuvchi `</p>`.",
            ] },
            { code: "<h1>My city</h1>\n<p>Samarkand is more than 2700 years old.</p>\n<h2>What to see</h2>\n<p>Start with the <strong>Registan</strong>.</p>" },
            { p: [
              "`h1` is the main heading, and there is one on a page. `h2` and `h3` are smaller headings, `p` is a paragraph, `strong` is important text.\nSpaces and new lines in the code don't matter: only tags do.",
              "`h1` это главный заголовок, на странице он один. `h2` и `h3` поменьше, `p` это абзац, `strong` важный текст.\nПробелы и переносы в коде не важны: важны только теги.",
              "`h1` asosiy sarlavha, sahifada bitta bo‘ladi. `h2` va `h3` kichikroq, `p` xatboshi, `strong` muhim matn.\nKoddagi bo‘sh joy va yangi qator ahamiyatsiz: faqat teglar muhim.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which tag is written correctly?", "Какой тег написан верно?", "Qaysi teg to‘g‘ri yozilgan?"], options: ["<p>Hello</p>", "<p>Hello<p>", "p Hello /p", "(p)Hello(/p)"], why: ["The closing tag has a slash.", "В закрывающем теге есть слеш.", "Yopuvchi tegda chiziq bo‘ladi."] },
            { kind: "page", q: ["Make a page about yourself: one main heading and two paragraphs.", "Сделайте страницу о себе: один главный заголовок и два абзаца.", "O‘zingiz haqingizda sahifa qiling: bitta asosiy sarlavha va ikkita xatboshi."], start: "", tests: [["$$('h1').length===1&&$('h1').textContent.trim()", ["There is one h1 with text", "Есть один h1 с текстом", "Matnli bitta h1 bor"]], ["$$('p').filter(p=>p.textContent.trim()).length>=2", ["There are two paragraphs", "Есть два абзаца", "Ikkita xatboshi bor"]]], hint: ["<h1>…</h1>, then <p>…</p> twice.", "<h1>…</h1>, потом дважды <p>…</p>.", "<h1>…</h1>, keyin ikki marta <p>…</p>."], solution: "<h1>Hi, I'm Aziz</h1>\n<p>I live in Tashkent.</p>\n<p>I like chess and pilaf.</p>" },
          ],
        },
        {
          slug: "links-images",
          title: ["Links and pictures", "Ссылки и картинки", "Havola va rasmlar"],
          goal: ["Connect pages and show images.", "Связать страницы и показать картинки.", "Sahifalarni bog‘lash va rasm ko‘rsatish."],
          blocks: [
            { p: [
              "A tag can have attributes: extra information inside the opening tag, `name=\"value\"`.\nThe link `<a>` needs `href`, the address. The image `<img>` needs `src`, the file, and `alt`, a description in words. `img` has no closing tag.",
              "У тега бывают атрибуты: дополнительные сведения внутри открывающего тега, `имя=\"значение\"`.\nСсылке `<a>` нужен `href`, то есть адрес. Картинке `<img>` нужен `src`, то есть файл, и `alt`, описание словами. У `img` нет закрывающего тега.",
              "Tegning atributlari bo‘ladi: ochuvchi teg ichidagi qo‘shimcha ma’lumot, `nom=\"qiymat\"`.\n`<a>` havolaga `href`, ya’ni manzil kerak. `<img>` rasmga `src`, ya’ni fayl, va `alt`, so‘z bilan tavsif kerak. `img` ning yopuvchi tegi yo‘q.",
            ] },
            { code: "<p>Read about it on\n  <a href=\"https://en.wikipedia.org/wiki/Registan\">Wikipedia</a>.\n</p>\n<img alt=\"A blue tile with a star\" width=\"120\"\n  src=\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><rect width='10' height='10' fill='teal'/><path d='M5 1l1 3 3 1-3 1-1 3-1-3-3-1 3-1z' fill='white'/></svg>\">" },
            { note: [
              "`alt` is read aloud to blind people and shown when the picture doesn't load. Write what is important in the picture.",
              "`alt` читают вслух незрячим людям, и он виден, если картинка не загрузилась. Пишите, что на ней важно.",
              "`alt` ko‘zi ojizlarga o‘qib beriladi, rasm yuklanmasa ko‘rinadi. Rasmda nima muhimligini yozing.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What is alt for?", "Для чего нужен alt?", "alt nima uchun kerak?"], options: [["It describes the picture in words.", "Описывает картинку словами.", "Rasmni so‘z bilan tasvirlaydi."], ["It makes the picture larger.", "Увеличивает картинку.", "Rasmni kattalashtiradi."], ["It is the address of the file.", "Это адрес файла.", "Fayl manzili."], ["It hides the picture.", "Прячет картинку.", "Rasmni yashiradi."]], why: ["For those who can't see the picture for any reason.", "Для тех, кто по любой причине не видит картинку.", "Rasmni biror sababdan ko‘ra olmaydiganlar uchun."] },
            { kind: "page", q: ["Make a paragraph with a link to https://example.com with any text.", "Сделайте абзац со ссылкой на https://example.com с любым текстом.", "Istalgan matn bilan https://example.com ga havolasi bor xatboshi qiling."], start: "<p>\n  \n</p>", tests: [["$('p a')", ["The link is inside the paragraph", "Ссылка внутри абзаца", "Havola xatboshi ichida"]], ["$('a').href==='https://example.com/'", ["The address is right", "Адрес верный", "Manzil to‘g‘ri"]], ["$('a').textContent.trim()", ["The link has a text", "У ссылки есть текст", "Havolaning matni bor"]]], hint: ["<a href=\"https://example.com\">text</a>", "<a href=\"https://example.com\">текст</a>", "<a href=\"https://example.com\">matn</a>"], solution: "<p>\n  Look at <a href=\"https://example.com\">this page</a>.\n</p>" },
          ],
        },
        {
          slug: "html-lists",
          title: ["Lists and tables", "Списки и таблицы", "Ro‘yxat va jadvallar"],
          goal: ["Arrange information.", "Разложить информацию по полочкам.", "Ma’lumotni tartiblash."],
          blocks: [
            { p: [
              "`ul` is a list with dots, `ol` is a numbered one. Each item is an `li` inside.",
              "`ul` это список с точками, `ol` нумерованный. Каждый пункт это `li` внутри.",
              "`ul` nuqtali ro‘yxat, `ol` raqamli. Har bir band ichidagi `li`.",
            ] },
            { code: "<h2>Pilaf</h2>\n<ul>\n  <li>rice</li>\n  <li>carrots</li>\n  <li>meat</li>\n</ul>\n<ol>\n  <li>Fry the meat.</li>\n  <li>Add the carrots.</li>\n</ol>" },
            { p: [
              "A table has rows, `tr`. In a row there are cells: `th` for headings and `td` for data.",
              "Таблица состоит из строк `tr`. В строке ячейки: `th` для заголовков и `td` для данных.",
              "Jadval `tr` qatorlardan iborat. Qatorda kataklar: sarlavha uchun `th`, ma’lumot uchun `td`.",
            ] },
            { code: "<table>\n  <tr><th>Day</th><th>Lesson</th></tr>\n  <tr><td>Monday</td><td>Maths</td></tr>\n  <tr><td>Tuesday</td><td>English</td></tr>\n</table>" },
          ],
          checks: [
            { kind: "choice", q: ["Which list fits the steps of a recipe?", "Какой список подходит для шагов рецепта?", "Retsept qadamlari uchun qaysi ro‘yxat mos?"], options: ["ol", "ul", "table", "p"], why: ["The order matters, so the numbers are needed.", "Порядок важен, поэтому нужны номера.", "Tartib muhim, shuning uchun raqam kerak."] },
            { kind: "page", q: ["Make a list with dots of your three favourite dishes.", "Сделайте список с точками из трёх любимых блюд.", "Uchta sevimli taomingizdan nuqtali ro‘yxat qiling."], start: "", tests: [["$('ul')", ["There is a ul", "Есть ul", "ul bor"]], ["$$('ul > li').filter(x=>x.textContent.trim()).length>=3", ["It has three li with text", "В нём три li с текстом", "Ichida matnli uchta li bor"]]], hint: ["<ul> with three <li>…</li> inside.", "<ul>, а внутри три <li>…</li>.", "<ul>, ichida uchta <li>…</li>."], solution: "<ul>\n  <li>pilaf</li>\n  <li>manti</li>\n  <li>samsa</li>\n</ul>" },
          ],
        },
        {
          slug: "forms",
          title: ["Forms", "Формы", "Formalar"],
          goal: ["Ask the visitor for something.", "Попросить что-то у посетителя.", "Tashrifchidan biror narsa so‘rash."],
          blocks: [
            { p: [
              "`input` is a field. Its `type` changes a lot: `text`, `email`, `number`, `date`, `checkbox`. On a phone the right type opens the right keyboard.\nEach field needs a `label`: tie them together with `for` and `id`.",
              "`input` это поле. Его `type` меняет многое: `text`, `email`, `number`, `date`, `checkbox`. На телефоне правильный тип откроет нужную клавиатуру.\nКаждому полю нужна подпись `label`: свяжите их через `for` и `id`.",
              "`input` maydon. Uning `type` i ko‘p narsani o‘zgartiradi: `text`, `email`, `number`, `date`, `checkbox`. Telefonda to‘g‘ri tur kerakli klaviaturani ochadi.\nHar maydonga `label` yozuvi kerak: ularni `for` va `id` bilan bog‘lang.",
            ] },
            { code: "<label for=\"mail\">Your email</label><br>\n<input id=\"mail\" type=\"email\" placeholder=\"name@mail.com\">\n<p>\n  <label><input type=\"checkbox\"> I like tea</label>\n</p>\n<button>Send</button>" },
          ],
          checks: [
            { kind: "choice", q: ["How are a label and a field tied?", "Как связаны подпись и поле?", "Yozuv va maydon qanday bog‘lanadi?"], options: ['for="a" + id="a"', 'name="a" + src="a"', 'href="a" + id="a"', 'class="a" + class="a"'], why: ["for of the label repeats the id of the field.", "for у подписи повторяет id поля.", "label dagi for maydonning id sini takrorlaydi."] },
            { kind: "page", q: ["Make a field for age with the type number, a label tied to it, and a button.", "Сделайте поле для возраста с типом number, связанную с ним подпись и кнопку.", "Yosh uchun number turidagi maydon, unga bog‘langan yozuv va tugma qiling."], start: "", tests: [["$('input').type==='number'", ["The type is number", "Тип поля number", "Turi number"]], ["$('input').labels.length>0", ["The label is tied to the field", "Подпись связана с полем", "Yozuv maydonga bog‘langan"]], ["$('button')", ["There is a button", "Есть кнопка", "Tugma bor"]]], hint: ["<label for=\"age\">Age</label> and <input id=\"age\" type=\"number\">", "<label for=\"age\">Возраст</label> и <input id=\"age\" type=\"number\">", "<label for=\"age\">Yosh</label> va <input id=\"age\" type=\"number\">"], solution: "<label for=\"age\">Age</label>\n<input id=\"age\" type=\"number\">\n<button>OK</button>" },
          ],
        },
      ],
    },
    {
      title: ["CSS: the look", "CSS: внешний вид", "CSS: ko‘rinish"],
      lessons: [
        {
          slug: "css-start",
          title: ["Colours and fonts", "Цвета и шрифты", "Rang va shriftlar"],
          goal: ["Change how things look.", "Изменить внешний вид.", "Ko‘rinishni o‘zgartirish."],
          blocks: [
            { p: [
              "CSS is a list of rules: whom to change (the selector) and how (the properties). In the lesson we keep it in the tag `<style>`.",
              "CSS это список правил: кого менять (селектор) и как (свойства). В уроке мы держим его в теге `<style>`.",
              "CSS qoidalar ro‘yxati: kimni (selektor) va qanday (xossalar) o‘zgartirish. Darsda uni `<style>` tegida yozamiz.",
            ] },
            { code: "<style>\n  h1 { color: purple; }\n  p { font-size: 18px; line-height: 1.6; }\n  .hint { background: #fff3d6; color: #5a3b00; }\n</style>\n<h1>Tea</h1>\n<p>Green tea is drunk hot, even in July.</p>\n<p class=\"hint\">Fill the cup only by half.</p>" },
            { p: [
              "`h1` changes all headings of this kind. A dot means a class: `.hint` changes everything with `class=\"hint\"`. A class can be given to many elements.\nColours can be words (`purple`) or codes (`#fff3d6`).",
              "`h1` меняет все такие заголовки. Точка значит класс: `.hint` меняет всё, у чего `class=\"hint\"`. Один класс можно дать многим элементам.\nЦвета бывают словами (`purple`) и кодами (`#fff3d6`).",
              "`h1` barcha shunday sarlavhalarni o‘zgartiradi. Nuqta klassni bildiradi: `.hint` `class=\"hint\"` bor hammasini o‘zgartiradi. Bitta klassni ko‘p elementga berish mumkin.\nRanglar so‘z (`purple`) yoki kod (`#fff3d6`) bo‘ladi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["How do you choose all elements with class=\"card\"?", "Как выбрать все элементы с class=\"card\"?", "class=\"card\" bo‘lgan barcha elementlar qanday tanlanadi?"], options: [".card { }", "card { }", "#card { }", "<card> { }"], why: ["A dot is for a class, # is for an id.", "Точка для класса, # для id.", "Nuqta klass uchun, # esa id uchun."] },
            { kind: "page", q: ["Make the heading blue (blue) and the paragraph 20px in size.", "Сделайте заголовок синим (blue), а абзац размером 20px.", "Sarlavhani ko‘k (blue), xatboshini 20px o‘lchamda qiling."], start: "<style>\n  \n</style>\n<h1>Weather</h1>\n<p>It is sunny.</p>", tests: [["css('h1','color')==='rgb(0, 0, 255)'", ["The heading is blue", "Заголовок синий", "Sarlavha ko‘k"]], ["css('p','fontSize')==='20px'", ["The paragraph is 20px", "Абзац 20px", "Xatboshi 20px"]]], hint: ["h1 { color: blue; } and p { font-size: 20px; }", "h1 { color: blue; } и p { font-size: 20px; }", "h1 { color: blue; } va p { font-size: 20px; }"], solution: "<style>\n  h1 { color: blue; }\n  p { font-size: 20px; }\n</style>\n<h1>Weather</h1>\n<p>It is sunny.</p>" },
          ],
        },
        {
          slug: "box",
          title: ["Everything is a box", "Всё это коробки", "Hammasi quti"],
          goal: ["Control the space inside and outside.", "Управлять местом внутри и снаружи.", "Ichki va tashqi joyni boshqarish."],
          blocks: [
            { p: [
              "Every element is a rectangle. From the inside out: content, `padding` (air inside), `border` (the frame), `margin` (the distance to neighbours).",
              "Каждый элемент это прямоугольник. Изнутри наружу: содержимое, `padding` (воздух внутри), `border` (рамка), `margin` (расстояние до соседей).",
              "Har element to‘rtburchak. Ichkaridan tashqariga: mazmun, `padding` (ichki havo), `border` (ramka), `margin` (qo‘shnigacha masofa).",
            ] },
            { code: "<style>\n  .card {\n    padding: 20px;\n    border: 2px solid teal;\n    border-radius: 16px;\n    margin: 12px;\n    width: 220px;\n  }\n</style>\n<div class=\"card\">First card</div>\n<div class=\"card\">Second card</div>" },
            { p: [
              "`padding: 10px 20px` means 10 above and below, 20 at the sides. Text without padding sticks to the frame, and that is the most common mistake of beginners.",
              "`padding: 10px 20px` значит 10 сверху и снизу, 20 по бокам. Текст без padding прилипает к рамке, это самая частая ошибка новичков.",
              "`padding: 10px 20px` tepa-pastda 10, yonlarda 20 degani. Paddingsiz matn ramkaga yopishib qoladi, bu yangi o‘rganuvchilarning eng ko‘p xatosi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What makes the distance between two cards?", "Что создаёт расстояние между двумя карточками?", "Ikki kartochka orasidagi masofani nima beradi?"], options: ["margin", "padding", "border", "color"], why: ["Margin is outside the frame, padding is inside.", "Margin снаружи рамки, padding внутри.", "Margin ramka tashqarisida, padding ichida."] },
            { kind: "page", q: ["Give the button 12px of padding on all sides, no border (border: none) and round corners of 20px.", "Дайте кнопке padding 12px со всех сторон, уберите рамку (border: none) и скруглите углы на 20px.", "Tugmaga har tomondan 12px padding bering, ramkasini olib tashlang (border: none) va burchaklarini 20px yumaloqlang."], start: "<style>\n  button {\n    background: gold;\n  }\n</style>\n<button>Buy a ticket</button>", tests: [["css('button','paddingTop')==='12px'&&css('button','paddingLeft')==='12px'", ["Padding is 12px", "Padding 12px", "Padding 12px"]], ["css('button','borderTopStyle')==='none'", ["There is no border", "Рамки нет", "Ramka yo‘q"]], ["css('button','borderTopLeftRadius')==='20px'", ["The corners are round", "Углы скруглены", "Burchaklar yumaloq"]]], hint: ["padding: 12px; border: none; border-radius: 20px;", "padding: 12px; border: none; border-radius: 20px;", "padding: 12px; border: none; border-radius: 20px;"], solution: "<style>\n  button {\n    background: gold;\n    padding: 12px;\n    border: none;\n    border-radius: 20px;\n  }\n</style>\n<button>Buy a ticket</button>" },
          ],
        },
        {
          slug: "flexbox",
          title: ["Side by side: flex", "В ряд: flex", "Yonma-yon: flex"],
          goal: ["Put elements in a row.", "Поставить элементы в ряд.", "Elementlarni qatorga qo‘yish."],
          blocks: [
            { p: [
              "Boxes stand one under another. To put them in a row, write `display: flex` for their parent.\n`gap` is the space between them, `justify-content` spreads them along the row, `align-items` lines them up in height.",
              "Коробки стоят одна под другой. Чтобы поставить их в ряд, напишите `display: flex` их родителю.\n`gap` это промежуток, `justify-content` распределяет по ряду, `align-items` выравнивает по высоте.",
              "Qutilar bir-birining ostida turadi. Qatorga qo‘yish uchun ularning ota-elementiga `display: flex` yozing.\n`gap` oraliq, `justify-content` qator bo‘ylab taqsimlaydi, `align-items` balandlik bo‘yicha tekislaydi.",
            ] },
            { code: "<style>\n  .menu {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 12px;\n    background: #eef3ff;\n    padding: 12px;\n  }\n</style>\n<div class=\"menu\">\n  <strong>Chai</strong>\n  <span>Menu</span>\n  <button>Order</button>\n</div>" },
            { note: [
              "Add `flex-wrap: wrap`, and the boxes that don't fit go to the next line. On a phone it saves the page.",
              "Добавьте `flex-wrap: wrap`, и всё, что не поместилось, перейдёт на новую строку. На телефоне это спасает страницу.",
              "`flex-wrap: wrap` qo‘shing, sig‘maganlari keyingi qatorga o‘tadi. Telefonda bu sahifani qutqaradi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Who gets display: flex?", "Кому пишут display: flex?", "display: flex kimga yoziladi?"], options: [["the parent of the boxes", "родителю коробок", "qutilarning ota-elementiga"], ["each box", "каждой коробке", "har bir qutiga"], ["only the last box", "только последней", "faqat oxirgisiga"], ["the text", "тексту", "matnga"]], why: ["The parent places its children.", "Родитель расставляет своих детей.", "Ota-element bolalarini joylashtiradi."] },
            { kind: "page", q: ["Put the three pictures in a row, with 16px between them, in the centre of the row.", "Поставьте три блока в ряд по центру с промежутком 16px.", "Uchta blokni markazda, orasida 16px bilan qatorga qo‘ying."], start: "<style>\n  .row {\n    \n  }\n  .row div { background: tomato; width: 50px; height: 50px; }\n</style>\n<div class=\"row\">\n  <div></div>\n  <div></div>\n  <div></div>\n</div>", tests: [["css('.row','display')==='flex'", ["They are in a row", "Они стоят в ряд", "Ular qatorda"]], ["css('.row','columnGap')==='16px'", ["The gap is 16px", "Промежуток 16px", "Oraliq 16px"]], ["css('.row','justifyContent')==='center'", ["They are in the centre", "Они по центру", "Ular markazda"]]], hint: ["display: flex; gap: 16px; justify-content: center;", "display: flex; gap: 16px; justify-content: center;", "display: flex; gap: 16px; justify-content: center;"], solution: "<style>\n  .row {\n    display: flex;\n    gap: 16px;\n    justify-content: center;\n  }\n  .row div { background: tomato; width: 50px; height: 50px; }\n</style>\n<div class=\"row\">\n  <div></div>\n  <div></div>\n  <div></div>\n</div>" },
          ],
        },
        {
          slug: "responsive",
          title: ["Phone and computer", "Телефон и компьютер", "Telefon va kompyuter"],
          goal: ["Make a page that fits any screen.", "Сделать страницу для любого экрана.", "Har qanday ekranga mos sahifa qilish."],
          blocks: [
            { p: [
              "Most people will open your page on a phone. Three habits help:\nset `max-width` instead of `width`; use a grid that counts columns by itself; change things with `@media` only when it is necessary.",
              "Большинство откроет вашу страницу с телефона. Помогают три привычки:\nписать `max-width` вместо `width`; брать сетку, которая сама считает колонки; менять что-то через `@media`, только если это нужно.",
              "Ko‘pchilik sahifangizni telefonda ochadi. Uch odat yordam beradi:\n`width` o‘rniga `max-width`; ustunni o‘zi sanaydigan to‘r; `@media` faqat kerak bo‘lganda.",
            ] },
            { code: "<style>\n  .grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n    gap: 10px;\n  }\n  .grid div { background: #d8f0e4; padding: 16px; }\n  h1 { font-size: 34px; }\n  @media (max-width: 500px) {\n    h1 { font-size: 24px; }\n  }\n</style>\n<h1>Our cakes</h1>\n<div class=\"grid\">\n  <div>Honey</div><div>Cherry</div><div>Nut</div><div>Lemon</div>\n</div>" },
          ],
          checks: [
            { kind: "choice", q: ["The picture is wider than the phone and the page moves sideways. What helps?", "Картинка шире телефона, и страница ездит вбок. Что поможет?", "Rasm telefondan keng, sahifa yonga suriladi. Nima yordam beradi?"], options: ["max-width: 100%", "width: 2000px", "margin: 100%", "font-size: 100%"], why: ["The picture will never be wider than its parent.", "Картинка никогда не станет шире родителя.", "Rasm ota-elementidan keng bo‘lmaydi."] },
            { kind: "page", q: ["The card must be at most 300px wide and stand in the centre: use max-width and margin with auto at the sides.", "Карточка должна быть не шире 300px и стоять по центру: используйте max-width и margin с auto по бокам.", "Kartochka eni ko‘pi bilan 300px bo‘lib, markazda tursin: max-width va yonlarda auto li margin ishlating."], start: "<style>\n  .card {\n    background: lavender;\n    padding: 16px;\n  }\n</style>\n<div class=\"card\">Hello</div>", tests: [["css('.card','maxWidth')==='300px'", ["max-width is 300px", "max-width 300px", "max-width 300px"]], ["Math.abs($('.card').getBoundingClientRect().left+$('.card').getBoundingClientRect().right-innerWidth)<3", ["The card is in the centre", "Карточка по центру", "Kartochka markazda"]]], hint: ["max-width: 300px; margin: 0 auto;", "max-width: 300px; margin: 0 auto;", "max-width: 300px; margin: 0 auto;"], solution: "<style>\n  .card {\n    background: lavender;\n    padding: 16px;\n    max-width: 300px;\n    margin: 0 auto;\n  }\n</style>\n<div class=\"card\">Hello</div>" },
          ],
        },
      ],
    },
    {
      title: ["JavaScript: life", "JavaScript: жизнь", "JavaScript: hayot"],
      lessons: [
        {
          slug: "js-start",
          title: ["The page listens to you", "Страница вас слушается", "Sahifa sizga quloq soladi"],
          goal: ["Change a page with a program.", "Менять страницу программой.", "Sahifani dastur bilan o‘zgartirish."],
          blocks: [
            { p: [
              "JavaScript lives in the tag `<script>`. `const` makes a value that won't be replaced, `let` one that will.\n`document.querySelector(\"#name\")` finds an element, just like a CSS selector.",
              "JavaScript живёт в теге `<script>`. `const` создаёт значение, которое не заменят, `let` то, которое будет меняться.\n`document.querySelector(\"#name\")` находит элемент так же, как селектор в CSS.",
              "JavaScript `<script>` tegida yashaydi. `const` almashmaydigan, `let` o‘zgaradigan qiymat yaratadi.\n`document.querySelector(\"#name\")` elementni CSS selektori kabi topadi.",
            ] },
            { code: "<h1 id=\"title\">…</h1>\n<p id=\"sum\"></p>\n<script>\n  const name = \"Malika\";\n  let points = 10;\n  points = points + 5;\n\n  document.querySelector(\"#title\").textContent = `Hello, ${name}!`;\n  document.querySelector(\"#sum\").textContent = \"Points: \" + points;\n</script>" },
            { p: [
              "Put the script after the elements, or it won't find them. Texts in backticks take values with `${ }`, like f-strings in Python.",
              "Ставьте скрипт после элементов, иначе он их не найдёт. Тексты в обратных кавычках принимают значения через `${ }`, как f-строки в Python.",
              "Skriptni elementlardan keyin qo‘ying, aks holda ularni topmaydi. Teskari qo‘shtirnoqdagi matn `${ }` orqali qiymat oladi, Python f-satri kabi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What does textContent change?", "Что меняет textContent?", "textContent nimani o‘zgartiradi?"], options: [["the text of an element", "текст элемента", "element matnini"], ["its colour", "его цвет", "rangini"], ["its address", "его адрес", "manzilini"], ["the name of the file", "имя файла", "fayl nomini"]], why: ["Colours are changed through style or classes.", "Цвет меняют через style или классы.", "Rang style yoki klass orqali o‘zgartiriladi."] },
            { kind: "page", q: ["With JavaScript write the product 12 · 12 into the element #answer.", "С помощью JavaScript запишите в элемент #answer произведение 12 · 12.", "JavaScript yordamida #answer elementiga 12 · 12 ko‘paytmasini yozing."], start: "<p>12 · 12 = <b id=\"answer\">?</b></p>\n<script>\n  \n</script>", tests: [["$('#answer').textContent.trim()==='144'", ["The answer is 144", "Ответ 144", "Javob 144"]], ["document.documentElement.innerHTML.includes('querySelector')||document.documentElement.innerHTML.includes('getElementById')", ["The script did it", "Это сделал скрипт", "Buni skript qildi"]]], hint: ["document.querySelector(\"#answer\").textContent = 12 * 12;", "document.querySelector(\"#answer\").textContent = 12 * 12;", "document.querySelector(\"#answer\").textContent = 12 * 12;"], solution: "<p>12 · 12 = <b id=\"answer\">?</b></p>\n<script>\n  document.querySelector(\"#answer\").textContent = 12 * 12;\n</script>" },
          ],
        },
        {
          slug: "events",
          title: ["Clicks", "Нажатия", "Bosishlar"],
          goal: ["Do something when a button is pressed.", "Делать что-то по нажатию кнопки.", "Tugma bosilganda biror ish qilish."],
          blocks: [
            { p: [
              "`addEventListener(\"click\", ...)` says: when this is clicked, do that. The action is a function, and the short form is `() => { … }`.",
              "`addEventListener(\"click\", ...)` говорит: когда сюда нажмут, сделай это. Действие это функция, её короткая запись `() => { … }`.",
              "`addEventListener(\"click\", ...)` deydi: bu bosilganda shuni qil. Amal funksiya, qisqa yozuvi `() => { … }`.",
            ] },
            { code: "<button id=\"like\">Like</button>\n<span id=\"count\">0</span>\n<script>\n  let count = 0;\n  const button = document.querySelector(\"#like\");\n  button.addEventListener(\"click\", () => {\n    count += 1;\n    document.querySelector(\"#count\").textContent = count;\n  });\n</script>" },
            { p: [
              "Click a few times. The variable remembers the number between clicks because it was made outside the function.",
              "Нажмите несколько раз. Переменная помнит число между нажатиями, потому что создана вне функции.",
              "Bir necha marta bosing. O‘zgaruvchi funksiyadan tashqarida yaratilgani uchun bosishlar orasida sonni eslab qoladi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["let count = 0 is moved inside the function. What will we see?", "let count = 0 перенесли внутрь функции. Что мы увидим?", "let count = 0 funksiya ichiga ko‘chirildi. Nimani ko‘ramiz?"], options: [["always 1", "всегда 1", "doim 1"], ["everything as before", "всё как раньше", "avvalgidek"], ["always 0", "всегда 0", "doim 0"], ["an error", "ошибку", "xato"]], why: ["At every click it is made anew, 0, and then becomes 1.", "При каждом нажатии она создаётся заново, 0, и становится 1.", "Har bosishda yangidan 0 bo‘lib yaratiladi va 1 bo‘ladi."] },
            { kind: "page", q: ["When the button is clicked, the text of #box must become Open.", "По нажатию кнопки текст #box должен стать Open.", "Tugma bosilganda #box matni Open bo‘lsin."], start: "<p id=\"box\">Closed</p>\n<button>Open the box</button>\n<script>\n  \n</script>", tests: [["$('#box').textContent==='Closed'", ["At first it is Closed", "Сначала Closed", "Avval Closed"]], ["($('button').click(),$('#box').textContent.trim()==='Open')", ["After a click it is Open", "После нажатия Open", "Bosgandan keyin Open"]]], hint: ["document.querySelector(\"button\").addEventListener(\"click\", () => { … })", "document.querySelector(\"button\").addEventListener(\"click\", () => { … })", "document.querySelector(\"button\").addEventListener(\"click\", () => { … })"], solution: "<p id=\"box\">Closed</p>\n<button>Open the box</button>\n<script>\n  document.querySelector(\"button\").addEventListener(\"click\", () => {\n    document.querySelector(\"#box\").textContent = \"Open\";\n  });\n</script>" },
          ],
        },
        {
          slug: "js-conditions",
          title: ["Read a field and decide", "Прочитать поле и решить", "Maydonni o‘qish va qaror qilish"],
          goal: ["Check what the visitor has written.", "Проверять, что написал посетитель.", "Tashrifchi yozganini tekshirish."],
          blocks: [
            { p: [
              "The text of a field is in `.value`, and it is always a text: use `Number(...)` to count.\nConditions stand in round brackets and blocks in curly ones. Compare with three signs: `===`.",
              "Текст поля лежит в `.value`, и это всегда текст: для счёта берите `Number(...)`.\nУсловия пишут в круглых скобках, блоки в фигурных. Сравнивают тремя знаками: `===`.",
              "Maydon matni `.value` da, u doim matn: hisob uchun `Number(...)` ishlating.\nShart yumaloq qavsda, blok jingalak qavsda. Uchta belgi bilan solishtiriladi: `===`.",
            ] },
            { code: "<label>How old are you? <input id=\"age\" type=\"number\"></label>\n<button>Check</button>\n<p id=\"answer\"></p>\n<script>\n  const answer = document.querySelector(\"#answer\");\n  document.querySelector(\"button\").addEventListener(\"click\", () => {\n    const age = Number(document.querySelector(\"#age\").value);\n    if (age >= 18) {\n      answer.textContent = \"You can vote\";\n    } else if (age > 0) {\n      answer.textContent = `Wait ${18 - age} more`;\n    } else {\n      answer.textContent = \"Write your age\";\n    }\n  });\n</script>" },
          ],
          checks: [
            { kind: "choice", q: ["The field contains 5. What is field.value + 1?", "В поле написано 5. Чему равно field.value + 1?", "Maydonda 5 yozilgan. field.value + 1 nima?"], options: ['"51"', "6", "5", "NaN"], why: ["value is a text, so 1 is glued to it. Number(field.value) + 1 gives 6.", "value это текст, поэтому 1 приклеилась. Number(field.value) + 1 даст 6.", "value matn, shuning uchun 1 yopishadi. Number(field.value) + 1 esa 6 beradi."] },
            { kind: "page", q: ["After a click write even into #out if the number in the field is even, and odd if it is odd.", "По нажатию запишите в #out слово even, если число в поле чётное, и odd, если нечётное.", "Bosilganda #out ga maydondagi son juft bo‘lsa even, toq bo‘lsa odd deb yozing."], start: "<input id=\"n\" type=\"number\">\n<button>Check</button>\n<p id=\"out\"></p>\n<script>\n  \n</script>", tests: [["($('#n').value=8,$('button').click(),$('#out').textContent.trim()==='even')", ["8 is even", "8 это even", "8 bu even"]], ["($('#n').value=15,$('button').click(),$('#out').textContent.trim()==='odd')", ["15 is odd", "15 это odd", "15 bu odd"]]], hint: ["The remainder: n % 2 === 0", "Остаток: n % 2 === 0", "Qoldiq: n % 2 === 0"], solution: "<input id=\"n\" type=\"number\">\n<button>Check</button>\n<p id=\"out\"></p>\n<script>\n  document.querySelector(\"button\").addEventListener(\"click\", () => {\n    const n = Number(document.querySelector(\"#n\").value);\n    document.querySelector(\"#out\").textContent = n % 2 === 0 ? \"even\" : \"odd\";\n  });\n</script>" },
          ],
        },
        {
          slug: "js-project",
          title: ["Project: a to-do list", "Проект: список дел", "Loyiha: ishlar ro‘yxati"],
          goal: ["Create elements and remove them.", "Создавать элементы и убирать их.", "Element yaratish va olib tashlash."],
          blocks: [
            { p: [
              "A list in JavaScript is `[ ]`, and `for (const x of list)` goes through it. `document.createElement(\"li\")` makes a new element, `append` puts it on the page.",
              "Список в JavaScript это `[ ]`, а `for (const x of list)` проходит по нему. `document.createElement(\"li\")` создаёт элемент, `append` ставит его на страницу.",
              "JavaScript’da ro‘yxat `[ ]`, `for (const x of list)` uning bo‘ylab yuradi. `document.createElement(\"li\")` element yaratadi, `append` sahifaga qo‘yadi.",
            ] },
            { code: "<ul id=\"list\"></ul>\n<script>\n  const plans = [\"learn 5 words\", \"water the flowers\", \"call grandma\"];\n  const list = document.querySelector(\"#list\");\n\n  for (const plan of plans) {\n    const item = document.createElement(\"li\");\n    item.textContent = plan;\n    item.addEventListener(\"click\", () => item.remove());\n    list.append(item);\n  }\n</script>" },
            { p: [
              "Click a line, and it disappears. Always put a visitor's text in with `textContent`, not `innerHTML`: then nobody can slip their own code into your page.",
              "Нажмите на строку, и она исчезнет. Чужой текст всегда вставляйте через `textContent`, а не `innerHTML`: тогда никто не подсунет на вашу страницу свой код.",
              "Qatorni bosing, u yo‘qoladi. Begona matnni doim `innerHTML` emas, `textContent` bilan qo‘ying: shunda hech kim sahifangizga o‘z kodini tiqishtira olmaydi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Why is textContent safer for a visitor's text?", "Почему textContent безопаснее для чужого текста?", "Nega begona matn uchun textContent xavfsizroq?"], options: [["Tags are shown as text and don't work.", "Теги показываются как текст и не срабатывают.", "Teglar matn bo‘lib ko‘rinadi, ishlamaydi."], ["It is shorter.", "Он короче.", "U qisqaroq."], ["It checks the spelling.", "Он проверяет орфографию.", "Imloni tekshiradi."], ["It hides the text.", "Он прячет текст.", "Matnni yashiradi."]], why: ["innerHTML would run whatever was put in it.", "innerHTML выполнил бы всё, что в него подложили.", "innerHTML ichiga solingan narsani bajarib yuborardi."] },
            { kind: "page", q: ["A click on the button must add the text of the field to the list as a new li and empty the field. Don't add an empty text.", "Нажатие кнопки должно добавлять текст поля в список новым li и очищать поле. Пустой текст добавлять нельзя.", "Tugma bosilganda maydon matni ro‘yxatga yangi li bo‘lib qo‘shilsin va maydon bo‘shasin. Bo‘sh matn qo‘shilmasin."], start: "<input id=\"plan\">\n<button>Add</button>\n<ul id=\"list\"></ul>\n<script>\n  const field = document.querySelector(\"#plan\");\n  const list = document.querySelector(\"#list\");\n  \n</script>", tests: [["($('#plan').value='bread',$('button').click(),$$('#list li').length===1&&$('#list li').textContent.trim()==='bread')", ["The text is added", "Текст добавляется", "Matn qo‘shiladi"]], ["$('#plan').value===''", ["The field is empty again", "Поле снова пустое", "Maydon yana bo‘sh"]], ["($('#plan').value='',$('button').click(),$$('#list li').length===1)", ["An empty text isn't added", "Пустой текст не добавляется", "Bo‘sh matn qo‘shilmaydi"]]], hint: ["In the click: if (field.value.trim() === \"\") return; then create li, append it, field.value = \"\".", "В обработчике: if (field.value.trim() === \"\") return; потом создать li, append, field.value = \"\".", "Bosilganda: if (field.value.trim() === \"\") return; keyin li yarating, append, field.value = \"\"."], solution: "<input id=\"plan\">\n<button>Add</button>\n<ul id=\"list\"></ul>\n<script>\n  const field = document.querySelector(\"#plan\");\n  const list = document.querySelector(\"#list\");\n  document.querySelector(\"button\").addEventListener(\"click\", () => {\n    if (field.value.trim() === \"\") return;\n    const item = document.createElement(\"li\");\n    item.textContent = field.value;\n    list.append(item);\n    field.value = \"\";\n  });\n</script>" },
          ],
        },
      ],
    },
  ],
};
