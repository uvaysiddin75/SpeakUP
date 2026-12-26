import type { Course } from "./types";

export const PYTHON: Course = {
  slug: "python",
  language: "python",
  title: ["Python", "Python", "Python"],
  description: [
    "From the first line to your own small programs. The code runs right on the page.",
    "От первой строки до своих маленьких программ. Код запускается прямо на странице.",
    "Birinchi qatordan o‘z kichik dasturlaringizgacha. Kod sahifaning o‘zida ishlaydi.",
  ],
  units: [
    {
      title: ["First steps", "Первые шаги", "Birinchi qadamlar"],
      lessons: [
        {
          slug: "print",
          title: ["Say something: print", "Скажи что-нибудь: print", "Biror narsa ayt: print"],
          goal: ["Show text on the screen.", "Вывести текст на экран.", "Matnni ekranga chiqarish."],
          blocks: [
            { p: [
              "A program is a list of commands. Python does them one by one, from top to bottom.\nThe command `print` shows something on the screen.",
              "Программа — это список команд. Python выполняет их по одной, сверху вниз.\nКоманда `print` показывает что-нибудь на экране.",
              "Dastur buyruqlar ro‘yxati. Python ularni birma-bir, yuqoridan pastga bajaradi.\n`print` buyrug‘i ekranda biror narsani ko‘rsatadi.",
            ] },
            { code: 'print("Hello!")\nprint("My name is Python.")' },
            { p: [
              "Text is always in quotes: `\"Hello\"` or `'Hello'`. Numbers don't need quotes.\nA line that starts with `#` is a comment: Python skips it, people read it.",
              "Текст всегда в кавычках: `\"Hello\"` или `'Hello'`. Числа пишут без кавычек.\nСтрока после знака `#` это комментарий: Python её пропускает, а люди читают.",
              "Matn doim qo‘shtirnoqda: `\"Hello\"` yoki `'Hello'`. Sonlar qo‘shtirnoqsiz yoziladi.\n`#` belgisidan keyingi qator izoh: Python uni o‘tkazib yuboradi, odamlar o‘qiydi.",
            ] },
            { code: '# Several things in one print, separated by commas\nprint("I am", 17, "years old")\nprint()          # an empty line\nprint("Bye!")' },
            { note: [
              "Change the examples and press Run. You can't break anything.",
              "Меняйте примеры и нажимайте «Запустить». Сломать ничего нельзя.",
              "Misollarni o‘zgartirib, «Ishga tushirish»ni bosing. Hech narsani buzib bo‘lmaydi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which line works?", "Какая строка сработает?", "Qaysi qator ishlaydi?"], options: ['print("Hi")', "print(Hi)", 'Print("Hi")', 'print "Hi"'], why: [
              "Text needs quotes, print is written with a small letter, and the brackets are necessary.",
              "Тексту нужны кавычки, print пишется с маленькой буквы, а скобки обязательны.",
              "Matnga qo‘shtirnoq kerak, print kichik harf bilan yoziladi, qavslar shart.",
            ] },
            { kind: "python", q: ["Print two lines:\nI am learning Python\nIt is fun", "Выведите две строки:\nI am learning Python\nIt is fun", "Ikki qator chiqaring:\nI am learning Python\nIt is fun"], start: "# your code\n", tests: [["", "I am learning Python\nIt is fun"]], hint: ["Two print commands, one for each line. Copy the text exactly.", "Две команды print, по одной на строку. Текст должен совпасть точно.", "Ikkita print, har qatorga bittadan. Matn aynan bir xil bo‘lsin."], solution: 'print("I am learning Python")\nprint("It is fun")' },
          ],
        },
        {
          slug: "variables",
          title: ["Boxes with names: variables", "Коробки с именами: переменные", "Nomli qutilar: o‘zgaruvchilar"],
          goal: ["Remember a value and use it again.", "Запомнить значение и использовать его снова.", "Qiymatni eslab qolish va qayta ishlatish."],
          blocks: [
            { p: [
              "A variable is a name for a value. The sign `=` means \"put into\", not \"is equal\".",
              "Переменная — это имя для значения. Знак `=` значит «положить в», а не «равно».",
              "O‘zgaruvchi qiymatning nomi. `=` belgisi «teng» emas, «ichiga sol» degani.",
            ] },
            { code: 'name = "Aziza"\nage = 16\nprint(name, "is", age)\n\nage = age + 1     # one more year\nprint("Next year:", age)' },
            { p: [
              "Names are written without spaces: `my_score`. They can't start with a digit, and `score` and `Score` are different names.\nChoose names that say what is inside: `price`, not `x`.",
              "Имена пишут без пробелов: `my_score`. Они не начинаются с цифры, а `score` и `Score` это разные имена.\nВыбирайте говорящие имена: `price`, а не `x`.",
              "Nomlar bo‘sh joysiz yoziladi: `my_score`. Raqamdan boshlanmaydi, `score` va `Score` turli nomlar.\nMa’noli nom tanlang: `x` emas, `price`.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What will this print?\n\na = 5\nb = a\na = 7\nprint(b)", "Что выведет программа?\n\na = 5\nb = a\na = 7\nprint(b)", "Dastur nima chiqaradi?\n\na = 5\nb = a\na = 7\nprint(b)"], options: ["5", "7", "a", ["an error", "ошибку", "xato"]], why: [
              "b got the value 5. Later only a was changed.",
              "b получила значение 5. Потом поменялась только a.",
              "b ga 5 qiymati berildi. Keyin faqat a o‘zgardi.",
            ] },
            { kind: "python", q: ["The variables are ready. Swap their values, so that the program prints: tea coffee", "Переменные уже есть. Поменяйте их значения местами, чтобы программа вывела: tea coffee", "O‘zgaruvchilar tayyor. Qiymatlarini almashtiring, dastur shuni chiqarsin: tea coffee"], start: 'first = "coffee"\nsecond = "tea"\n\n# swap them here\n\nprint(first, second)', tests: [["", "tea coffee"]], hint: ["You need a third box: temp = first. Python can also do it in one line: a, b = b, a", "Нужна третья коробка: temp = first. А ещё Python умеет в одну строку: a, b = b, a", "Uchinchi quti kerak: temp = first. Python buni bir qatorda ham qiladi: a, b = b, a"], solution: 'first = "coffee"\nsecond = "tea"\n\nfirst, second = second, first\n\nprint(first, second)' },
          ],
        },
        {
          slug: "numbers",
          title: ["Numbers and arithmetic", "Числа и арифметика", "Sonlar va arifmetika"],
          goal: ["Use Python as a clever calculator.", "Использовать Python как умный калькулятор.", "Python’dan aqlli kalkulyator sifatida foydalanish."],
          blocks: [
            { p: [
              "`+  -  *  /` work as in maths, and `**` is a power.\n`//` divides without a remainder, `%` gives the remainder: 17 = 5 · 3 + 2.",
              "`+  -  *  /` работают как в математике, а `**` это степень.\n`//` делит нацело, `%` даёт остаток: 17 = 5 · 3 + 2.",
              "`+  -  *  /` matematikadagidek ishlaydi, `**` esa daraja.\n`//` butun bo‘ladi, `%` qoldiqni beradi: 17 = 5 · 3 + 2.",
            ] },
            { code: "print(7 + 3 * 2)     # 13: multiplication first\nprint((7 + 3) * 2)   # 20\nprint(17 / 5)        # 3.4\nprint(17 // 5)       # 3\nprint(17 % 5)        # 2\nprint(2 ** 10)       # 1024" },
            { p: [
              "There are whole numbers (`int`) and numbers with a point (`float`). The result of `/` is always a float: `6 / 2` is `3.0`.\n`round(3.14159, 2)` leaves two digits after the point.",
              "Бывают целые числа (`int`) и числа с точкой (`float`). Результат `/` всегда с точкой: `6 / 2` это `3.0`.\n`round(3.14159, 2)` оставит две цифры после точки.",
              "Butun sonlar (`int`) va nuqtali sonlar (`float`) bor. `/` natijasi doim nuqtali: `6 / 2` bu `3.0`.\n`round(3.14159, 2)` nuqtadan keyin ikki raqam qoldiradi.",
            ] },
            { note: [
              "The remainder is a useful trick: `n % 2` is 0 for even numbers and 1 for odd ones.",
              "Остаток очень полезен: `n % 2` равно 0 у чётных чисел и 1 у нечётных.",
              "Qoldiq juda foydali: `n % 2` juft sonlarda 0, toq sonlarda 1.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What is 23 % 4?", "Чему равно 23 % 4?", "23 % 4 nimaga teng?"], options: ["3", "5", "5.75", "0"], why: ["4 goes into 23 five times (20), and 3 is left.", "4 помещается в 23 пять раз (20), и остаётся 3.", "4 soni 23 ga besh marta sig‘adi (20), 3 qoladi."] },
            { kind: "python", q: ["A film lasts 135 minutes. Print the hours and the minutes that are left, in one line: 2 15", "Фильм идёт 135 минут. Выведите часы и оставшиеся минуты в одной строке: 2 15", "Film 135 daqiqa davom etadi. Soat va qolgan daqiqani bir qatorda chiqaring: 2 15"], start: "minutes = 135\n", tests: [["", "2 15"]], hint: ["Whole hours: minutes // 60. What is left: minutes % 60.", "Целые часы: minutes // 60. Остаток: minutes % 60.", "Butun soat: minutes // 60. Qoldiq: minutes % 60."], solution: "minutes = 135\nprint(minutes // 60, minutes % 60)" },
          ],
        },
        {
          slug: "strings",
          title: ["Text and f-strings", "Текст и f-строки", "Matn va f-satrlar"],
          goal: ["Put values inside a text.", "Вставлять значения внутрь текста.", "Matn ichiga qiymat qo‘yish."],
          blocks: [
            { p: [
              "Text is called a string (`str`). Strings can be joined with `+` and repeated with `*`.",
              "Текст называют строкой (`str`). Строки склеивают знаком `+` и повторяют знаком `*`.",
              "Matn satr (`str`) deyiladi. Satrlar `+` bilan ulanadi, `*` bilan takrorlanadi.",
            ] },
            { code: 'print("sun" + "flower")\nprint("ha" * 3)\nprint(len("Samarkand"))     # how many letters' },
            { p: [
              "The handiest tool is the f-string: write `f` before the quotes, and values go inside in curly brackets.",
              "Самое удобное — f-строка: перед кавычками пишем `f`, а значения вставляем в фигурных скобках.",
              "Eng qulayi f-satr: qo‘shtirnoq oldidan `f` yoziladi, qiymatlar jingalak qavsda qo‘yiladi.",
            ] },
            { code: 'city = "Bukhara"\ntemp = 31.456\nprint(f"It is {temp:.1f} degrees in {city}.")\nprint(f"{city.upper()} has {len(city)} letters.")' },
            { note: [
              "`\"5\" + \"5\"` is `\"55\"`: these are texts. To add a number to a text, use an f-string or `str(5)`.",
              "`\"5\" + \"5\"` это `\"55\"`: здесь тексты. Чтобы добавить к тексту число, берите f-строку или `str(5)`.",
              "`\"5\" + \"5\"` bu `\"55\"`: bular matn. Matnga son qo‘shish uchun f-satr yoki `str(5)` ishlating.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ['What does print("3" * 4) show?', 'Что покажет print("3" * 4)?', 'print("3" * 4) nimani ko‘rsatadi?'], options: ["3333", "12", "3 3 3 3", ["an error", "ошибку", "xatoni"]], why: ["\"3\" is a text, so it is repeated four times.", "\"3\" это текст, поэтому он повторится четыре раза.", "\"3\" matn, shuning uchun to‘rt marta takrorlanadi."] },
            { kind: "python", q: ["Use an f-string to print: 3 kg of apples cost 45000 sum", "С помощью f-строки выведите: 3 kg of apples cost 45000 sum", "f-satr yordamida chiqaring: 3 kg of apples cost 45000 sum"], start: 'fruit = "apples"\nkg = 3\nprice = 15000\n', tests: [["", "3 kg of apples cost 45000 sum"]], hint: ["You can calculate inside the brackets: {kg * price}", "Внутри скобок можно считать: {kg * price}", "Qavs ichida hisoblash mumkin: {kg * price}"], solution: 'fruit = "apples"\nkg = 3\nprice = 15000\nprint(f"{kg} kg of {fruit} cost {kg * price} sum")' },
          ],
        },
        {
          slug: "input",
          title: ["Ask the user: input", "Спросить человека: input", "Foydalanuvchidan so‘rash: input"],
          goal: ["Make a program that listens.", "Сделать программу, которая слушает.", "Tinglaydigan dastur yozish."],
          blocks: [
            { p: [
              "`input` waits for a line from the user and returns it as text.\nOn this page, write the answers in the box under the code before you press Run, one per line.",
              "`input` ждёт строку от пользователя и возвращает её как текст.\nНа этой странице впишите ответы в поле под кодом до запуска, каждый на новой строке.",
              "`input` foydalanuvchidan qator kutadi va uni matn sifatida qaytaradi.\nBu sahifada javoblarni ishga tushirishdan oldin kod ostidagi maydonga yozing, har birini yangi qatorda.",
            ] },
            { code: 'name = input("What is your name? ")\nprint(f"Nice to meet you, {name}!")' },
            { p: [
              "The answer is always text, even `\"17\"`. To count with it, turn it into a number: `int(...)` for whole numbers, `float(...)` for numbers with a point.",
              "Ответ всегда текст, даже `\"17\"`. Чтобы считать, превратите его в число: `int(...)` для целых, `float(...)` для чисел с точкой.",
              "Javob doim matn, hatto `\"17\"` ham. Hisoblash uchun songa aylantiring: butun son uchun `int(...)`, nuqtali uchun `float(...)`.",
            ] },
            { code: 'year = int(input("Year of birth: "))\nprint("In 2030 you will be", 2030 - year)' },
          ],
          checks: [
            { kind: "choice", q: ["The user types 5. What does this print?\n\nx = input()\nprint(x + x)", "Пользователь вводит 5. Что выведет программа?\n\nx = input()\nprint(x + x)", "Foydalanuvchi 5 yozadi. Dastur nima chiqaradi?\n\nx = input()\nprint(x + x)"], options: ["55", "10", "5", "x + x"], why: ["input gives text, so the two texts are joined.", "input даёт текст, поэтому два текста склеились.", "input matn beradi, shuning uchun ikki matn ulanadi."] },
            { kind: "python", q: ["Read two whole numbers, each from its own line, and print their sum.", "Прочитайте два целых числа, каждое с новой строки, и выведите их сумму.", "Har biri alohida qatorda berilgan ikkita butun sonni o‘qing va yig‘indisini chiqaring."], start: "", tests: [["2\n3", "5"], ["100\n-1", "99"]], hint: ["a = int(input()) reads one number. You need two of these lines.", "a = int(input()) читает одно число. Таких строк нужно две.", "a = int(input()) bitta sonni o‘qiydi. Bunday qatordan ikkita kerak."], solution: "a = int(input())\nb = int(input())\nprint(a + b)" },
            { kind: "python", q: ["Read the side of a square (a whole number). Print its perimeter and its area in one line: for 5 it is 20 25", "Прочитайте сторону квадрата (целое число). Выведите периметр и площадь в одной строке: для 5 это 20 25", "Kvadrat tomonini (butun son) o‘qing. Perimetri va yuzini bir qatorda chiqaring: 5 uchun 20 25"], start: "", tests: [["5", "20 25"], ["12", "48 144"]], hint: ["Perimeter: side * 4. Area: side * side.", "Периметр: side * 4. Площадь: side * side.", "Perimetr: side * 4. Yuza: side * side."], solution: "side = int(input())\nprint(side * 4, side * side)" },
          ],
        },
      ],
    },
    {
      title: ["Decisions", "Решения", "Qarorlar"],
      lessons: [
        {
          slug: "if",
          title: ["If something is true", "Если что-то верно", "Agar biror narsa to‘g‘ri bo‘lsa"],
          goal: ["Let the program choose.", "Научить программу выбирать.", "Dasturga tanlashni o‘rgatish."],
          blocks: [
            { p: [
              "A comparison gives `True` or `False`:\n`==` equal, `!=` not equal, `<  >  <=  >=`.\nOne `=` puts a value into a box; two `==` ask a question.",
              "Сравнение даёт `True` (правда) или `False` (ложь):\n`==` равно, `!=` не равно, `<  >  <=  >=`.\nОдин `=` кладёт значение, два `==` задают вопрос.",
              "Taqqoslash `True` (rost) yoki `False` (yolg‘on) beradi:\n`==` teng, `!=` teng emas, `<  >  <=  >=`.\nBitta `=` qiymat soladi, ikkita `==` savol beradi.",
            ] },
            { code: 'temp = 38.2\nprint(temp > 37)\n\nif temp > 37:\n    print("You should rest.")\n    print("Drink some water.")\nprint("This line is always printed.")' },
            { p: [
              "After the condition there is a colon, and the lines that belong to `if` are moved four spaces to the right. This indent is how Python knows where the block ends.",
              "После условия стоит двоеточие, а строки, которые относятся к `if`, сдвинуты на четыре пробела. По этому отступу Python понимает, где кончается блок.",
              "Shartdan keyin ikki nuqta turadi, `if` ga tegishli qatorlar to‘rt bo‘sh joy o‘ngga suriladi. Python blok qayerda tugashini shu chekinishdan biladi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which condition checks that n is even?", "Какое условие проверяет, что n чётное?", "Qaysi shart n juftligini tekshiradi?"], options: ["n % 2 == 0", "n / 2 == 0", "n % 2 = 0", "n // 2 == 1"], why: ["An even number has no remainder when divided by 2.", "У чётного числа остаток от деления на 2 равен нулю.", "Juft sonni 2 ga bo‘lganda qoldiq nol bo‘ladi."] },
            { kind: "python", q: ["Read a whole number. If it is greater than 100, print big. After that, always print done.", "Прочитайте целое число. Если оно больше 100, выведите big. После этого всегда выводите done.", "Butun son o‘qing. U 100 dan katta bo‘lsa, big chiqaring. Keyin doim done chiqaring."], start: "n = int(input())\n", tests: [["150", "big\ndone"], ["100", "done"], ["7", "done"]], hint: ["print(\"done\") must stand without an indent.", "print(\"done\") должен стоять без отступа.", "print(\"done\") chekinishsiz turishi kerak."], solution: 'n = int(input())\nif n > 100:\n    print("big")\nprint("done")' },
          ],
        },
        {
          slug: "elif-else",
          title: ["Several ways: elif and else", "Несколько путей: elif и else", "Bir necha yo‘l: elif va else"],
          goal: ["Choose one of many answers.", "Выбрать один из многих ответов.", "Ko‘p javobdan bittasini tanlash."],
          blocks: [
            { p: [
              "`else` works when the condition is false. `elif` (else if) checks one more condition.\nPython goes from top to bottom and takes only the first true way.",
              "`else` срабатывает, когда условие ложно. `elif` (иначе если) проверяет ещё одно условие.\nPython идёт сверху вниз и выбирает только первый верный путь.",
              "`else` shart yolg‘on bo‘lsa ishlaydi. `elif` (aks holda agar) yana bir shartni tekshiradi.\nPython yuqoridan pastga yuradi va faqat birinchi to‘g‘ri yo‘lni tanlaydi.",
            ] },
            { code: 'score = 74\n\nif score >= 90:\n    print("Excellent")\nelif score >= 70:\n    print("Good")\nelif score >= 50:\n    print("Not bad")\nelse:\n    print("Try again")' },
            { note: [
              "The order matters. If `score >= 50` stood first, 95 points would be only \"Not bad\".",
              "Порядок важен. Если поставить `score >= 50` первым, 95 баллов будут только «Not bad».",
              "Tartib muhim. `score >= 50` birinchi tursa, 95 ball ham faqat «Not bad» bo‘ladi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["How many branches of one if … elif … elif … else can work in one run?", "Сколько веток одного if … elif … elif … else может сработать за один запуск?", "Bitta if … elif … elif … else ning nechta shoxi bir ishga tushirishda ishlaydi?"], options: [["exactly one", "ровно одна", "aynan bitta"], ["all that are true", "все верные", "barcha to‘g‘rilari"], ["two at most", "не больше двух", "ko‘pi bilan ikkita"], ["none", "ни одной", "hech biri"]], why: ["The first true one works, or else if none is true.", "Срабатывает первая верная, а если верных нет, то else.", "Birinchi to‘g‘risi ishlaydi, to‘g‘risi bo‘lmasa, else."] },
            { kind: "python", q: ["Read a whole number. Print positive, negative or zero.", "Прочитайте целое число. Выведите positive (больше нуля), negative (меньше нуля) или zero (ноль).", "Butun son o‘qing. positive (noldan katta), negative (noldan kichik) yoki zero (nol) chiqaring."], start: "n = int(input())\n", tests: [["5", "positive"], ["-3", "negative"], ["0", "zero"]], hint: ["Three ways: if n > 0, elif n < 0, else.", "Три пути: if n > 0, elif n < 0, else.", "Uchta yo‘l: if n > 0, elif n < 0, else."], solution: 'n = int(input())\nif n > 0:\n    print("positive")\nelif n < 0:\n    print("negative")\nelse:\n    print("zero")' },
            { kind: "python", q: ["Read two whole numbers, each from a new line. Print the greater one (if they are equal, print either).", "Прочитайте два целых числа с новых строк. Выведите большее (если равны, любое).", "Yangi qatorlardan ikkita butun son o‘qing. Kattasini chiqaring (teng bo‘lsa, istalganini)."], start: "a = int(input())\nb = int(input())\n", tests: [["4\n9", "9"], ["12\n3", "12"], ["7\n7", "7"]], hint: ["if a > b: print(a), otherwise print(b).", "if a > b: print(a), иначе print(b).", "if a > b: print(a), aks holda print(b)."], solution: "a = int(input())\nb = int(input())\nif a > b:\n    print(a)\nelse:\n    print(b)" },
          ],
        },
        {
          slug: "logic",
          title: ["And, or, not", "И, или, не", "Va, yoki, emas"],
          goal: ["Join several conditions.", "Соединять несколько условий.", "Bir necha shartni birlashtirish."],
          blocks: [
            { p: [
              "`and` is true when both parts are true. `or` is true when at least one is. `not` turns the answer round.",
              "`and` верно, когда верны обе части. `or` верно, когда верна хотя бы одна. `not` переворачивает ответ.",
              "`and` ikkala qism to‘g‘ri bo‘lsa to‘g‘ri. `or` kamida bittasi to‘g‘ri bo‘lsa to‘g‘ri. `not` javobni teskari qiladi.",
            ] },
            { code: 'age = 15\nhas_ticket = True\n\nif has_ticket and age >= 12:\n    print("Come in")\n\nday = "Sunday"\nif day == "Saturday" or day == "Sunday":\n    print("No school")\n\nif not has_ticket:\n    print("Buy a ticket")' },
            { p: [
              "Write the full condition on both sides: `day == \"Saturday\" or day == \"Sunday\"`. The short form `day == \"Saturday\" or \"Sunday\"` is a famous trap: it is always true.\nA range is easy: `12 <= age < 18`.",
              "С обеих сторон пишите условие целиком: `day == \"Saturday\" or day == \"Sunday\"`. Короткое `day == \"Saturday\" or \"Sunday\"` это известная ловушка: оно всегда верно.\nПромежуток записать просто: `12 <= age < 18`.",
              "Ikkala tomonda shartni to‘liq yozing: `day == \"Saturday\" or day == \"Sunday\"`. Qisqa `day == \"Saturday\" or \"Sunday\"` mashhur tuzoq: u doim to‘g‘ri.\nOraliq oson yoziladi: `12 <= age < 18`.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["x = 7. Which is True?", "x = 7. Что из этого True?", "x = 7. Qaysi biri True?"], options: ["x > 5 and x < 10", "x > 5 and x < 6", "x < 5 or x > 8", "not x == 7"], why: ["7 is greater than 5 and less than 10: both parts are true.", "7 больше 5 и меньше 10: верны обе части.", "7 soni 5 dan katta va 10 dan kichik: ikkala qism to‘g‘ri."] },
            { kind: "python", q: ["Read a year. Print leap if it is a leap year and ordinary if it is not.\nA leap year is divisible by 4 but not by 100, or it is divisible by 400.", "Прочитайте год. Выведите leap, если он високосный, и ordinary, если нет.\nВисокосный делится на 4, но не на 100, или же делится на 400.", "Yilni o‘qing. Kabisa yili bo‘lsa leap, bo‘lmasa ordinary chiqaring.\nKabisa yili 4 ga bo‘linadi, lekin 100 ga bo‘linmaydi, yoki 400 ga bo‘linadi."], start: "year = int(input())\n", tests: [["2024", "leap"], ["2023", "ordinary"], ["1900", "ordinary"], ["2000", "leap"]], hint: ["(year % 4 == 0 and year % 100 != 0) or year % 400 == 0", "(year % 4 == 0 and year % 100 != 0) or year % 400 == 0", "(year % 4 == 0 and year % 100 != 0) or year % 400 == 0"], solution: 'year = int(input())\nif (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:\n    print("leap")\nelse:\n    print("ordinary")' },
          ],
        },
      ],
    },
    {
      title: ["Repeating", "Повторение", "Takrorlash"],
      lessons: [
        {
          slug: "for-range",
          title: ["Again and again: for", "Снова и снова: for", "Yana va yana: for"],
          goal: ["Repeat a command as many times as you need.", "Повторить команду сколько нужно раз.", "Buyruqni kerakli marta takrorlash."],
          blocks: [
            { p: [
              "`for i in range(5):` repeats the block five times. The variable `i` takes the values 0, 1, 2, 3, 4: Python counts from zero.",
              "`for i in range(5):` повторит блок пять раз. Переменная `i` принимает значения 0, 1, 2, 3, 4: Python считает с нуля.",
              "`for i in range(5):` blokni besh marta takrorlaydi. `i` o‘zgaruvchisi 0, 1, 2, 3, 4 qiymatlarini oladi: Python noldan sanaydi.",
            ] },
            { code: 'for i in range(5):\n    print("Line number", i)' },
            { p: [
              "`range(1, 6)` gives 1, 2, 3, 4, 5: the start is included, the end is not.\n`range(10, 0, -2)` goes down with step 2: 10, 8, 6, 4, 2.",
              "`range(1, 6)` даёт 1, 2, 3, 4, 5: начало входит, конец нет.\n`range(10, 0, -2)` идёт вниз с шагом 2: 10, 8, 6, 4, 2.",
              "`range(1, 6)` 1, 2, 3, 4, 5 ni beradi: boshi kiradi, oxiri kirmaydi.\n`range(10, 0, -2)` 2 qadam bilan pastga tushadi: 10, 8, 6, 4, 2.",
            ] },
            { code: "for n in range(1, 11):\n    print(f\"7 x {n} = {7 * n}\")" },
          ],
          checks: [
            { kind: "choice", q: ["Which numbers does range(2, 6) give?", "Какие числа даёт range(2, 6)?", "range(2, 6) qaysi sonlarni beradi?"], options: ["2 3 4 5", "2 3 4 5 6", "3 4 5 6", "2 6"], why: ["The end is never included.", "Конец никогда не входит.", "Oxiri hech qachon kirmaydi."] },
            { kind: "python", q: ["Read a whole number n. Print all numbers from 1 to n, each on a new line.", "Прочитайте целое число n. Выведите все числа от 1 до n, каждое с новой строки.", "Butun n sonini o‘qing. 1 dan n gacha barcha sonlarni yangi qatordan chiqaring."], start: "n = int(input())\n", tests: [["3", "1\n2\n3"], ["1", "1"], ["6", "1\n2\n3\n4\n5\n6"]], hint: ["To include n, the end must be n + 1.", "Чтобы n вошло, конец должен быть n + 1.", "n kirishi uchun oxiri n + 1 bo‘lishi kerak."], solution: "n = int(input())\nfor i in range(1, n + 1):\n    print(i)" },
          ],
        },
        {
          slug: "accumulate",
          title: ["Collecting a result", "Накопить результат", "Natijani yig‘ish"],
          goal: ["Add up, count and find the largest.", "Складывать, считать и находить наибольшее.", "Qo‘shish, sanash va eng kattasini topish."],
          blocks: [
            { p: [
              "One pattern solves hundreds of tasks: make a box before the loop, change it inside, look at it after.",
              "Один приём решает сотни задач: до цикла завести коробку, внутри её менять, после посмотреть.",
              "Bitta usul yuzlab masalani yechadi: sikldan oldin quti ochish, ichida o‘zgartirish, keyin qarash.",
            ] },
            { code: "total = 0\nfor n in range(1, 101):\n    total += n        # the same as total = total + n\nprint(total)          # 5050" },
            { p: [
              "Counting works in the same way, only you add 1, and only when a condition is true.",
              "Подсчёт устроен так же, только прибавляем 1, и лишь когда условие верно.",
              "Sanash ham xuddi shunday, faqat 1 qo‘shiladi va faqat shart to‘g‘ri bo‘lganda.",
            ] },
            { code: "count = 0\nfor n in range(1, 51):\n    if n % 7 == 0:\n        count += 1\nprint(count, \"numbers up to 50 are divisible by 7\")" },
          ],
          checks: [
            { kind: "choice", q: ["Why is total = 0 written before the loop?", "Почему total = 0 пишут до цикла?", "Nega total = 0 sikldan oldin yoziladi?"], options: [["Inside, it would become 0 again at every step.", "Внутри она обнулялась бы на каждом шаге.", "Ichida har qadamda yana 0 bo‘lib qolardi."], ["Python doesn't allow = in a loop.", "Python не разрешает = в цикле.", "Python siklda = ga ruxsat bermaydi."], ["It makes the program faster.", "Так программа быстрее.", "Dastur tezlashadi."], ["It is only a habit.", "Это просто привычка.", "Bu shunchaki odat."]], why: ["The box must be prepared once and then only filled.", "Коробку готовят один раз, а потом только наполняют.", "Quti bir marta tayyorlanadi, keyin faqat to‘ldiriladi."] },
            { kind: "python", q: ["Read n. Then read n whole numbers, each from a new line, and print their sum.", "Прочитайте n. Затем прочитайте n целых чисел с новых строк и выведите их сумму.", "n ni o‘qing. Keyin yangi qatorlardan n ta butun son o‘qib, yig‘indisini chiqaring."], start: "n = int(input())\n", tests: [["3\n5\n10\n-2", "13"], ["1\n42", "42"], ["4\n1\n1\n1\n1", "4"]], hint: ["Inside the loop: total += int(input())", "Внутри цикла: total += int(input())", "Sikl ichida: total += int(input())"], solution: "n = int(input())\ntotal = 0\nfor i in range(n):\n    total += int(input())\nprint(total)" },
            { kind: "python", q: ["Read n and print the product 1 · 2 · 3 · … · n (the factorial).", "Прочитайте n и выведите произведение 1 · 2 · 3 · … · n (факториал).", "n ni o‘qing va 1 · 2 · 3 · … · n ko‘paytmasini (faktorial) chiqaring."], start: "n = int(input())\n", tests: [["5", "120"], ["1", "1"], ["10", "3628800"]], hint: ["For a product the box starts with 1, not with 0.", "Для произведения коробка начинается с 1, а не с 0.", "Ko‘paytma uchun quti 0 dan emas, 1 dan boshlanadi."], solution: "n = int(input())\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)" },
          ],
        },
        {
          slug: "while",
          title: ["While it is true: while", "Пока верно: while", "To‘g‘ri bo‘lguncha: while"],
          goal: ["Repeat when you don't know how many times.", "Повторять, когда число повторов неизвестно.", "Necha marta ekani noma’lum bo‘lsa, takrorlash."],
          blocks: [
            { p: [
              "`while` repeats the block as long as its condition is true. Something inside must change, or the loop will never end.",
              "`while` повторяет блок, пока условие верно. Внутри что-то должно меняться, иначе цикл не кончится никогда.",
              "`while` shart to‘g‘ri ekan blokni takrorlaydi. Ichida biror narsa o‘zgarishi kerak, aks holda sikl tugamaydi.",
            ] },
            { code: 'money = 1000\nyears = 0\nwhile money < 2000:\n    money = money * 1.1     # plus 10 percent\n    years += 1\nprint("Doubled in", years, "years")' },
            { p: [
              "`break` leaves the loop at once. It is handy when we wait for a certain word.",
              "`break` сразу выходит из цикла. Это удобно, когда ждём определённое слово.",
              "`break` sikldan darhol chiqadi. Ma’lum so‘zni kutganda qulay.",
            ] },
            { code: 'while True:\n    word = input("Say stop: ")\n    if word == "stop":\n        break\n    print("You said", word)\nprint("The end")' },
            { note: [
              "Made an endless loop? Don't worry: this page stops the program after eight seconds.",
              "Получился бесконечный цикл? Не страшно: страница остановит программу через восемь секунд.",
              "Cheksiz sikl bo‘lib qoldimi? Qo‘rqmang: sahifa dasturni sakkiz soniyadan keyin to‘xtatadi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What is wrong here?\n\nn = 3\nwhile n > 0:\n    print(n)", "Что здесь не так?\n\nn = 3\nwhile n > 0:\n    print(n)", "Bu yerda nima noto‘g‘ri?\n\nn = 3\nwhile n > 0:\n    print(n)"], options: [["n never changes, so it is endless", "n не меняется, цикл бесконечный", "n o‘zgarmaydi, sikl cheksiz"], ["it prints nothing", "ничего не выведет", "hech narsa chiqarmaydi"], ["it needs range", "нужен range", "range kerak"], ["nothing is wrong", "всё верно", "hammasi to‘g‘ri"]], why: ["Add n -= 1 inside, and it will count down 3, 2, 1.", "Добавьте внутрь n -= 1, и будет обратный отсчёт 3, 2, 1.", "Ichiga n -= 1 qo‘shing, 3, 2, 1 deb teskari sanaydi."] },
            { kind: "python", q: ["Read whole numbers until 0 comes. Print how many numbers there were before the zero.", "Читайте целые числа, пока не придёт 0. Выведите, сколько чисел было до нуля.", "0 kelguncha butun sonlarni o‘qing. Noldan oldin nechta son bo‘lganini chiqaring."], start: "count = 0\n", tests: [["4\n8\n15\n0", "3"], ["0", "0"], ["7\n0", "1"]], hint: ["while True, read the number, and if it is 0, break.", "while True, прочитать число, и если это 0, то break.", "while True, sonni o‘qing, 0 bo‘lsa break."], solution: "count = 0\nwhile True:\n    n = int(input())\n    if n == 0:\n        break\n    count += 1\nprint(count)" },
          ],
        },
        {
          slug: "nested-loops",
          title: ["Loops inside loops", "Цикл внутри цикла", "Sikl ichida sikl"],
          goal: ["Draw patterns and tables.", "Рисовать узоры и таблицы.", "Naqsh va jadval chizish."],
          blocks: [
            { p: [
              "A loop can stand inside another one. For each step of the outer loop, the inner loop runs from beginning to end, like the minutes inside each hour.",
              "Цикл может стоять внутри другого. На каждый шаг внешнего цикла внутренний проходит целиком, как минуты внутри каждого часа.",
              "Sikl boshqa sikl ichida turishi mumkin. Tashqi siklning har qadamida ichkisi to‘liq aylanadi, har soat ichidagi daqiqalar kabi.",
            ] },
            { code: 'for row in range(1, 4):\n    for col in range(1, 6):\n        print(row * col, end=" ")   # stay on the same line\n    print()                          # go to the next line' },
            { p: [
              "Often one loop is enough, because a string can be repeated.",
              "Часто хватает и одного цикла, ведь строку можно повторить.",
              "Ko‘pincha bitta sikl yetadi, chunki satrni takrorlash mumkin.",
            ] },
            { code: 'for i in range(1, 6):\n    print(" " * (5 - i) + "*" * (2 * i - 1))' },
          ],
          checks: [
            { kind: "choice", q: ["How many times will hi be printed?\n\nfor i in range(3):\n    for j in range(4):\n        print(\"hi\")", "Сколько раз выведется hi?\n\nfor i in range(3):\n    for j in range(4):\n        print(\"hi\")", "hi necha marta chiqadi?\n\nfor i in range(3):\n    for j in range(4):\n        print(\"hi\")"], options: ["12", "7", "4", "3"], why: ["Four times for each of the three steps: 3 · 4.", "По четыре раза на каждый из трёх шагов: 3 · 4.", "Uch qadamning har birida to‘rt marta: 3 · 4."] },
            { kind: "python", q: ["Read n and print a staircase of # signs with n steps. For 3:\n#\n##\n###", "Прочитайте n и выведите лесенку из знаков # с n ступенями. Для 3:\n#\n##\n###", "n ni o‘qing va # belgisidan n pog‘onali zina chiqaring. 3 uchun:\n#\n##\n###"], start: "n = int(input())\n", tests: [["3", "#\n##\n###"], ["1", "#"], ["5", "#\n##\n###\n####\n#####"]], hint: ["In step i there are i signs: \"#\" * i", "На шаге i ровно i знаков: \"#\" * i", "i-qadamda i ta belgi: \"#\" * i"], solution: 'n = int(input())\nfor i in range(1, n + 1):\n    print("#" * i)' },
          ],
        },
      ],
    },
    {
      title: ["Many values together", "Много значений вместе", "Ko‘p qiymat birga"],
      lessons: [
        {
          slug: "lists",
          title: ["Lists", "Списки", "Ro‘yxatlar"],
          goal: ["Keep many values under one name.", "Хранить много значений под одним именем.", "Ko‘p qiymatni bitta nom ostida saqlash."],
          blocks: [
            { p: [
              "A list is written in square brackets. Each element has a number, and the first one is number 0. The last one is `-1`.",
              "Список пишут в квадратных скобках. У каждого элемента есть номер, и первый — это номер 0. Последний можно взять как `-1`.",
              "Ro‘yxat kvadrat qavsda yoziladi. Har elementning raqami bor, birinchisi 0. Oxirgisini `-1` deb olish mumkin.",
            ] },
            { code: 'cities = ["Tashkent", "Samarkand", "Khiva"]\nprint(cities[0])\nprint(cities[-1])\nprint(len(cities))\n\ncities.append("Bukhara")      # add to the end\ncities[2] = "Nukus"            # replace\nprint(cities)' },
            { p: [
              "A `for` loop takes the elements one after another. No numbers are needed.",
              "Цикл `for` берёт элементы один за другим, номера не нужны.",
              "`for` sikli elementlarni birin-ketin oladi, raqam kerak emas.",
            ] },
            { code: 'prices = [12000, 5000, 8000]\nfor price in prices:\n    print("Price:", price)\nprint("Total:", sum(prices))\nprint("Cheapest:", min(prices), "Dearest:", max(prices))' },
            { note: [
              "If the list has 3 elements, `cities[3]` is an IndexError: the numbers are 0, 1, 2.",
              "Если в списке 3 элемента, `cities[3]` даст IndexError: номера здесь 0, 1, 2.",
              "Ro‘yxatda 3 element bo‘lsa, `cities[3]` IndexError beradi: raqamlar 0, 1, 2.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["a = [10, 20, 30, 40]. What is a[1]?", "a = [10, 20, 30, 40]. Чему равно a[1]?", "a = [10, 20, 30, 40]. a[1] nima?"], options: ["20", "10", "[10]", "40"], why: ["Counting starts from zero, so number 1 is the second element.", "Счёт идёт с нуля, поэтому номер 1 это второй элемент.", "Sanash noldan, shuning uchun 1-raqam ikkinchi element."] },
            { kind: "python", q: ["Print only the numbers greater than 10 from the list, each on a new line.", "Выведите из списка только числа больше 10, каждое с новой строки.", "Ro‘yxatdan faqat 10 dan katta sonlarni yangi qatordan chiqaring."], start: "numbers = [4, 25, 10, 13, 7, 99]\n", tests: [["", "25\n13\n99"]], hint: ["Inside for n in numbers write if n > 10.", "Внутри for n in numbers напишите if n > 10.", "for n in numbers ichida if n > 10 yozing."], solution: "numbers = [4, 25, 10, 13, 7, 99]\nfor n in numbers:\n    if n > 10:\n        print(n)" },
            { kind: "python", q: ["Read numbers from one line, separated by spaces, and print their average with one digit after the point.\nThe first line is already written.", "Прочитайте числа из одной строки через пробел и выведите их среднее с одной цифрой после точки.\nПервая строка уже написана.", "Bir qatorda bo‘sh joy bilan berilgan sonlarni o‘qing va o‘rtachasini nuqtadan keyin bitta raqam bilan chiqaring.\nBirinchi qator yozib qo‘yilgan."], start: "numbers = [int(x) for x in input().split()]\n", tests: [["4 5 3", "4.0"], ["10 20 25 30", "21.2"], ["7", "7.0"]], hint: ["The average is sum / len. Show it like this: f\"{average:.1f}\"", "Среднее это sum / len. Вывести так: f\"{average:.1f}\"", "O‘rtacha sum / len. Shunday chiqaring: f\"{average:.1f}\""], solution: 'numbers = [int(x) for x in input().split()]\naverage = sum(numbers) / len(numbers)\nprint(f"{average:.1f}")' },
          ],
        },
        {
          slug: "slices",
          title: ["Pieces of text and lists", "Кусочки текста и списков", "Matn va ro‘yxat bo‘laklari"],
          goal: ["Cut, turn round and take apart.", "Вырезать, переворачивать, разбирать.", "Kesish, teskari qilish, ajratish."],
          blocks: [
            { p: [
              "A string also has numbered letters. A slice `[start:end]` takes a piece; the end isn't included, as in range.",
              "У букв в строке тоже есть номера. Срез `[начало:конец]` берёт кусок; конец не входит, как в range.",
              "Satr harflarining ham raqami bor. `[boshi:oxiri]` kesimi bo‘lak oladi; oxiri range kabi kirmaydi.",
            ] },
            { code: 'word = "programming"\nprint(word[0], word[-1])\nprint(word[0:7])      # program\nprint(word[:3])       # from the start\nprint(word[3:])       # to the end\nprint(word[::-1])     # backwards' },
            { p: [
              "`split()` cuts a text into a list of words, and `join` glues a list back.",
              "`split()` режет текст на список слов, а `join` склеивает список обратно.",
              "`split()` matnni so‘zlar ro‘yxatiga bo‘ladi, `join` esa ro‘yxatni qayta ulaydi.",
            ] },
            { code: 'text = "to be or not to be"\nwords = text.split()\nprint(words)\nprint("-".join(words))\nprint(text.count("be"), "not" in text, text.replace("be", "eat"))' },
          ],
          checks: [
            { kind: "choice", q: ['s = "silkroad". What is s[4:]?', 's = "silkroad". Чему равно s[4:]?', 's = "silkroad". s[4:] nima?'], options: ["road", "silk", "kroad", "oad"], why: ["Letters 0–3 are s, i, l, k, and the rest starts at 4.", "Буквы 0–3 это s, i, l, k, а остальное начинается с 4.", "0–3 harflar s, i, l, k, qolgani 4 dan boshlanadi."] },
            { kind: "python", q: ["Read a word. Print yes if it reads the same backwards (level, anna) and no if it doesn't.", "Прочитайте слово. Выведите yes, если оно одинаково читается в обе стороны (level, anna), и no, если нет.", "So‘z o‘qing. U teskari ham bir xil o‘qilsa (level, anna) yes, aks holda no chiqaring."], start: "word = input()\n", tests: [["level", "yes"], ["python", "no"], ["anna", "yes"]], hint: ["Compare word with word[::-1].", "Сравните word и word[::-1].", "word va word[::-1] ni solishtiring."], solution: 'word = input()\nif word == word[::-1]:\n    print("yes")\nelse:\n    print("no")' },
            { kind: "python", q: ["Read a sentence and print the longest word in it. If there are several, print the first one.", "Прочитайте предложение и выведите самое длинное слово. Если таких несколько, первое.", "Gap o‘qing va eng uzun so‘zini chiqaring. Bir nechta bo‘lsa, birinchisini."], start: "words = input().split()\n", tests: [["I like watermelon very much", "watermelon"], ["one two six", "one"], ["a bb ccc bb", "ccc"]], hint: ["Keep the best word in a box and replace it when len(word) > len(best).", "Держите лучшее слово в коробке и меняйте, когда len(word) > len(best).", "Eng yaxshi so‘zni qutida saqlang, len(word) > len(best) bo‘lsa almashtiring."], solution: 'words = input().split()\nbest = ""\nfor word in words:\n    if len(word) > len(best):\n        best = word\nprint(best)' },
          ],
        },
        {
          slug: "dictionaries",
          title: ["Dictionaries", "Словари", "Lug‘atlar"],
          goal: ["Find a value by its key.", "Находить значение по ключу.", "Qiymatni kaliti bo‘yicha topish."],
          blocks: [
            { p: [
              "In a list we look by number, in a dictionary by a key: a word finds its translation, a name finds a phone number.",
              "В списке ищут по номеру, а в словаре по ключу: по слову перевод, по имени телефон.",
              "Ro‘yxatda raqam bo‘yicha, lug‘atda kalit bo‘yicha qidiriladi: so‘zdan tarjima, ismdan telefon.",
            ] },
            { code: 'capitals = {"Uzbekistan": "Tashkent", "Japan": "Tokyo"}\nprint(capitals["Japan"])\n\ncapitals["Italy"] = "Rome"          # a new pair\nprint("Italy" in capitals)\nprint(capitals.get("Peru", "I don\'t know"))\n\nfor country, city in capitals.items():\n    print(country, "->", city)' },
            { p: [
              "A classic: count how often each thing occurs. `get(key, 0)` returns 0 for a key that isn't there yet.",
              "Классика: посчитать, сколько раз что встречается. `get(key, 0)` вернёт 0, если ключа ещё нет.",
              "Klassika: har narsa necha marta uchrashini sanash. `get(key, 0)` kalit hali yo‘q bo‘lsa 0 qaytaradi.",
            ] },
            { code: 'counts = {}\nfor letter in "banana":\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts)' },
          ],
          checks: [
            { kind: "choice", q: ["What happens with d[\"x\"] if there is no key \"x\"?", "Что будет с d[\"x\"], если ключа \"x\" нет?", "\"x\" kaliti bo‘lmasa, d[\"x\"] nima bo‘ladi?"], options: ["KeyError", "None", "0", ["an empty string", "пустая строка", "bo‘sh satr"]], why: ["Square brackets demand that the key exists. Use get when you aren't sure.", "Квадратные скобки требуют, чтобы ключ был. Если не уверены, берите get.", "Kvadrat qavs kalit bor bo‘lishini talab qiladi. Ishonchingiz komil bo‘lmasa get ishlating."] },
            { kind: "python", q: ["Read a colour in English and print its translation from the dictionary. If there is no such word, print ?", "Прочитайте цвет на английском и выведите перевод из словаря. Если слова нет, выведите ?", "Inglizcha rangni o‘qing va lug‘atdan tarjimasini chiqaring. So‘z bo‘lmasa, ? chiqaring."], start: 'colours = {"red": "qizil", "blue": "ko\'k", "white": "oq"}\n', tests: [["red", "qizil"], ["white", "oq"], ["pink", "?"]], hint: ["colours.get(word, \"?\") does everything at once.", "colours.get(word, \"?\") делает всё сразу.", "colours.get(word, \"?\") hammasini birdan qiladi."], solution: 'colours = {"red": "qizil", "blue": "ko\'k", "white": "oq"}\nword = input()\nprint(colours.get(word, "?"))' },
            { kind: "python", q: ["Read a line of words. For each different word print the word and how many times it occurs, in the order of first appearance.\nFor \"tea milk tea\":\ntea 2\nmilk 1", "Прочитайте строку слов. Для каждого слова выведите его и сколько раз оно встретилось, в порядке появления.\nДля «tea milk tea»:\ntea 2\nmilk 1", "So‘zlar qatorini o‘qing. Har bir so‘zni va necha marta uchraganini birinchi paydo bo‘lish tartibida chiqaring.\n«tea milk tea» uchun:\ntea 2\nmilk 1"], start: "", tests: [["tea milk tea", "tea 2\nmilk 1"], ["a", "a 1"], ["x y x y x", "x 3\ny 2"]], hint: ["Count the words as in the banana example, then go through items().", "Посчитайте слова, как в примере с banana, затем пройдите по items().", "banana misolidagidek so‘zlarni sanang, keyin items() bo‘ylab yuring."], solution: "counts = {}\nfor word in input().split():\n    counts[word] = counts.get(word, 0) + 1\nfor word, n in counts.items():\n    print(word, n)" },
          ],
        },
        {
          slug: "sorting",
          title: ["Sorting and short lists", "Сортировка и короткая запись", "Saralash va qisqa yozuv"],
          goal: ["Put things in order and build lists in one line.", "Наводить порядок и создавать списки одной строкой.", "Tartiblash va bir qatorda ro‘yxat yaratish."],
          blocks: [
            { p: [
              "`sorted(list)` returns a new list in order. `reverse=True` turns it round, and `key` says what to compare.",
              "`sorted(list)` возвращает новый список по порядку. `reverse=True` разворачивает, а `key` говорит, что сравнивать.",
              "`sorted(list)` tartiblangan yangi ro‘yxat qaytaradi. `reverse=True` teskari qiladi, `key` nimani solishtirishni aytadi.",
            ] },
            { code: 'names = ["Timur", "Olim", "Bek", "Dilnoza"]\nprint(sorted(names))\nprint(sorted(names, key=len))\nprint(sorted([5, 2, 9], reverse=True))\n\nscores = {"Ali": 71, "Vera": 94, "Dan": 80}\nprint(sorted(scores, key=scores.get, reverse=True))' },
            { p: [
              "A new list can be made in one line: `[what for x in where if condition]`.",
              "Новый список можно создать одной строкой: `[что for x in откуда if условие]`.",
              "Yangi ro‘yxatni bir qatorda yaratish mumkin: `[nima for x in qayerdan if shart]`.",
            ] },
            { code: "squares = [n * n for n in range(1, 11)]\neven = [n for n in squares if n % 2 == 0]\nprint(squares)\nprint(even)" },
          ],
          checks: [
            { kind: "choice", q: ["What is [x * 2 for x in [1, 2, 3]]?", "Чему равно [x * 2 for x in [1, 2, 3]]?", "[x * 2 for x in [1, 2, 3]] nima?"], options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "6", "[1, 4, 9]"], why: ["Each element is taken in turn and doubled.", "Каждый элемент берётся по очереди и удваивается.", "Har bir element navbat bilan olinib, ikkilanadi."] },
            { kind: "python", q: ["Read numbers from one line and print the three largest in one line, from the largest down.", "Прочитайте числа из одной строки и выведите три наибольших в одной строке по убыванию.", "Bir qatordagi sonlarni o‘qing va eng katta uchtasini bir qatorda kamayish tartibida chiqaring."], start: "numbers = [int(x) for x in input().split()]\n", tests: [["5 1 9 7 3", "9 7 5"], ["10 20 30", "30 20 10"], ["4 4 4 1", "4 4 4"]], hint: ["Sort with reverse=True, take [:3], and print(*top) shows a list without brackets.", "Отсортируйте с reverse=True, возьмите [:3], а print(*top) выведет список без скобок.", "reverse=True bilan saralang, [:3] ni oling, print(*top) ro‘yxatni qavssiz chiqaradi."], solution: "numbers = [int(x) for x in input().split()]\ntop = sorted(numbers, reverse=True)[:3]\nprint(*top)" },
          ],
        },
      ],
    },
    {
      title: ["Functions", "Функции", "Funksiyalar"],
      lessons: [
        {
          slug: "functions",
          title: ["Your own commands", "Свои команды", "O‘z buyruqlaringiz"],
          goal: ["Give a name to a piece of code.", "Дать имя куску кода.", "Kod bo‘lagiga nom berish."],
          blocks: [
            { p: [
              "If you write the same thing twice, make a function. `def` describes it, and nothing happens until you call it by name with brackets.",
              "Если пишете одно и то же дважды, сделайте функцию. `def` её описывает, но ничего не происходит, пока вы не вызовете её по имени со скобками.",
              "Bir narsani ikki marta yozsangiz, funksiya qiling. `def` uni tasvirlaydi, lekin nomi va qavs bilan chaqirmaguningizcha hech narsa bo‘lmaydi.",
            ] },
            { code: 'def greet(name):\n    print(f"Hello, {name}!")\n    print("How are you?")\n\ngreet("Malika")\ngreet("Jasur")' },
            { p: [
              "`name` in the brackets is a parameter: a box that is filled at each call. There may be several, and some may have a ready value.",
              "`name` в скобках это параметр: коробка, которую наполняют при каждом вызове. Их может быть несколько, и у некоторых бывает готовое значение.",
              "Qavsdagi `name` parametr: har chaqirishda to‘ldiriladigan quti. Ular bir nechta bo‘lishi mumkin, ba’zilarining tayyor qiymati bo‘ladi.",
            ] },
            { code: 'def line(sign="-", length=20):\n    print(sign * length)\n\nline()\nline("*")\nline("=", 8)\nline(length=5)' },
          ],
          checks: [
            { kind: "choice", q: ["The program contains only this. What will it print?\n\ndef hello():\n    print(\"Hi\")", "В программе только это. Что она выведет?\n\ndef hello():\n    print(\"Hi\")", "Dasturda faqat shu bor. U nima chiqaradi?\n\ndef hello():\n    print(\"Hi\")"], options: [["nothing", "ничего", "hech narsa"], "Hi", "hello", ["an error", "ошибку", "xato"]], why: ["The function is described but never called. hello() is missing.", "Функция описана, но не вызвана. Не хватает hello().", "Funksiya tasvirlangan, lekin chaqirilmagan. hello() yetishmaydi."] },
            { kind: "python", q: ["Write a function box(n) that prints a square of n × n signs #. Below it is called with 2 and with 3.", "Напишите функцию box(n), которая выводит квадрат n × n из знаков #. Ниже её вызывают с 2 и с 3.", "# belgisidan n × n kvadrat chiqaradigan box(n) funksiyasini yozing. Pastda u 2 va 3 bilan chaqiriladi."], start: "# write the function here\n\n\nbox(2)\nprint()\nbox(3)", tests: [["", "##\n##\n\n###\n###\n###"]], hint: ["Inside: for i in range(n): print(\"#\" * n)", "Внутри: for i in range(n): print(\"#\" * n)", "Ichida: for i in range(n): print(\"#\" * n)"], solution: 'def box(n):\n    for i in range(n):\n        print("#" * n)\n\n\nbox(2)\nprint()\nbox(3)' },
          ],
        },
        {
          slug: "return",
          title: ["Give back an answer: return", "Вернуть ответ: return", "Javobni qaytarish: return"],
          goal: ["Write functions that calculate.", "Писать функции, которые считают.", "Hisoblaydigan funksiyalar yozish."],
          blocks: [
            { p: [
              "`print` shows something to a person. `return` gives a value back to the program, so that it can be used further.",
              "`print` показывает что-то человеку. `return` возвращает значение программе, чтобы им можно было пользоваться дальше.",
              "`print` odamga ko‘rsatadi. `return` qiymatni dasturga qaytaradi, undan keyin foydalanish mumkin bo‘ladi.",
            ] },
            { code: 'def area(width, height):\n    return width * height\n\nroom = area(4, 5)\nhall = area(3, 2)\nprint("Together:", room + hall)' },
            { p: [
              "After `return` the function ends at once. That makes conditions short.",
              "После `return` функция сразу заканчивается. Поэтому условия получаются короткими.",
              "`return` dan keyin funksiya darhol tugaydi. Shuning uchun shartlar qisqa bo‘ladi.",
            ] },
            { code: "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\nprint([n for n in range(50) if is_prime(n)])" },
          ],
          checks: [
            { kind: "choice", q: ["What does this print?\n\ndef double(x):\n    x * 2\n\nprint(double(4))", "Что выведет программа?\n\ndef double(x):\n    x * 2\n\nprint(double(4))", "Dastur nima chiqaradi?\n\ndef double(x):\n    x * 2\n\nprint(double(4))"], options: ["None", "8", "4", ["an error", "ошибку", "xato"]], why: ["Without return a function gives back None, that is, nothing.", "Без return функция возвращает None, то есть ничего.", "return bo‘lmasa, funksiya None, ya’ni hech narsa qaytaradi."] },
            { kind: "python", q: ["Write a function to_fahrenheit(c) that turns degrees Celsius into Fahrenheit: F = C · 9 / 5 + 32.", "Напишите функцию to_fahrenheit(c), которая переводит градусы Цельсия в Фаренгейты: F = C · 9 / 5 + 32.", "Selsiyni Farengeytga aylantiradigan to_fahrenheit(c) funksiyasini yozing: F = C · 9 / 5 + 32."], start: "# write the function here\n\n\nprint(to_fahrenheit(float(input())))", tests: [["0", "32.0"], ["100", "212.0"], ["25", "77.0"]], hint: ["The body is one line: return c * 9 / 5 + 32", "Тело из одной строки: return c * 9 / 5 + 32", "Tanasi bir qator: return c * 9 / 5 + 32"], solution: "def to_fahrenheit(c):\n    return c * 9 / 5 + 32\n\n\nprint(to_fahrenheit(float(input())))" },
            { kind: "python", q: ["Write a function count_vowels(text) that returns how many vowels (a, e, i, o, u) there are in a text with small letters.", "Напишите функцию count_vowels(text), которая возвращает число гласных (a, e, i, o, u) в тексте из маленьких букв.", "Kichik harfli matndagi unlilar (a, e, i, o, u) sonini qaytaradigan count_vowels(text) funksiyasini yozing."], start: "# write the function here\n\n\nprint(count_vowels(input()))", tests: [["hello world", "3"], ["rhythm", "0"], ["education", "5"]], hint: ["Go through the letters and check: if letter in \"aeiou\"", "Пройдите по буквам и проверьте: if letter in \"aeiou\"", "Harflar bo‘ylab yurib tekshiring: if letter in \"aeiou\""], solution: 'def count_vowels(text):\n    count = 0\n    for letter in text:\n        if letter in "aeiou":\n            count += 1\n    return count\n\n\nprint(count_vowels(input()))' },
          ],
        },
        {
          slug: "recursion",
          title: ["A function that calls itself", "Функция, которая вызывает себя", "O‘zini chaqiradigan funksiya"],
          goal: ["Solve a big task through a smaller one.", "Решать большую задачу через меньшую.", "Katta masalani kichigi orqali yechish."],
          blocks: [
            { p: [
              "Some tasks contain a smaller copy of themselves. 5! is 5 · 4!, and 4! is 4 · 3!, and so on, until we come to 1.\nSuch a function has two parts: the simplest case, where it stops, and a step towards it.",
              "Некоторые задачи содержат уменьшенную копию самих себя. 5! это 5 · 4!, а 4! это 4 · 3!, и так до 1.\nУ такой функции две части: самый простой случай, где она останавливается, и шаг к нему.",
              "Ba’zi masalalar ichida o‘zining kichik nusxasi bor. 5! bu 5 · 4!, 4! bu 4 · 3!, va shunday 1 gacha.\nBunday funksiyaning ikki qismi bor: to‘xtaydigan eng oddiy hol va unga qarab bir qadam.",
            ] },
            { code: "def factorial(n):\n    if n <= 1:                     # the simplest case\n        return 1\n    return n * factorial(n - 1)    # a smaller task\n\nprint(factorial(5))\nprint(factorial(20))" },
            { note: [
              "Forget the simplest case, and the function calls itself without end: RecursionError. A loop is often simpler; recursion shines with things like folders inside folders.",
              "Забудете простой случай, и функция будет вызывать себя без конца: RecursionError. Цикл часто проще, а рекурсия хороша там, где папки лежат в папках.",
              "Oddiy holni unutsangiz, funksiya o‘zini cheksiz chaqiradi: RecursionError. Ko‘pincha sikl osonroq, rekursiya esa papka ichida papka bo‘lgan joyda qulay.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What must every recursive function have?", "Что обязательно есть у каждой рекурсивной функции?", "Har bir rekursiv funksiyada nima bo‘lishi shart?"], options: [["a case where it stops", "случай, где она останавливается", "to‘xtaydigan hol"], ["a while loop", "цикл while", "while sikli"], ["two parameters", "два параметра", "ikki parametr"], ["a print", "print", "print"]], why: ["Otherwise the calls never end.", "Иначе вызовы никогда не закончатся.", "Aks holda chaqiruvlar tugamaydi."] },
            { kind: "python", q: ["Write a recursive function total(n) that returns 1 + 2 + … + n without a loop.", "Напишите рекурсивную функцию total(n), которая возвращает 1 + 2 + … + n без цикла.", "Siklsiz 1 + 2 + … + n ni qaytaradigan total(n) rekursiv funksiyasini yozing."], start: "# write the function here\n\n\nprint(total(int(input())))", tests: [["4", "10"], ["1", "1"], ["100", "5050"]], hint: ["total(1) is 1, and total(n) is n + total(n - 1).", "total(1) это 1, а total(n) это n + total(n - 1).", "total(1) bu 1, total(n) esa n + total(n - 1)."], solution: "def total(n):\n    if n == 1:\n        return 1\n    return n + total(n - 1)\n\n\nprint(total(int(input())))" },
          ],
        },
      ],
    },
    {
      title: ["Real programs", "Настоящие программы", "Haqiqiy dasturlar"],
      lessons: [
        {
          slug: "errors",
          title: ["When things go wrong: try", "Когда что-то пошло не так: try", "Biror narsa noto‘g‘ri ketsa: try"],
          goal: ["Read errors and survive them.", "Читать ошибки и переживать их.", "Xatolarni o‘qish va ulardan omon chiqish."],
          blocks: [
            { p: [
              "An error message isn't a punishment. Read the last line: it says what happened, and the line number says where.\n`try` lets the program go on: if an error happens inside, Python jumps to `except`.",
              "Сообщение об ошибке это не наказание. Читайте последнюю строку: там сказано, что случилось, а номер строки говорит, где.\n`try` позволяет программе продолжить: если внутри случилась ошибка, Python прыгает в `except`.",
              "Xato xabari jazo emas. Oxirgi qatorni o‘qing: nima bo‘lgani yozilgan, qator raqami esa qayerda ekanini aytadi.\n`try` dasturga davom etishga imkon beradi: ichida xato bo‘lsa, Python `except` ga o‘tadi.",
            ] },
            { code: 'for text in ["12", "seven", "0"]:\n    try:\n        n = int(text)\n        print("100 /", n, "=", 100 / n)\n    except ValueError:\n        print(text, "is not a number")\n    except ZeroDivisionError:\n        print("You can\'t divide by zero")' },
            { note: [
              "Name the error that you expect. A bare `except:` hides everything, even your own typos.",
              "Называйте ошибку, которую ждёте. Голый `except:` прячет всё, даже ваши опечатки.",
              "Kutayotgan xatoingizni nomlang. Yalang‘och `except:` hammasini, hatto o‘z xatolaringizni ham yashiradi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which error does int(\"hello\") give?", "Какую ошибку даст int(\"hello\")?", "int(\"hello\") qanday xato beradi?"], options: ["ValueError", "TypeError", "NameError", "SyntaxError"], why: ["The type is right (a text), but its value can't become a number.", "Тип подходит (текст), но его значение не превратить в число.", "Turi to‘g‘ri (matn), lekin qiymati songa aylanmaydi."] },
            { kind: "python", q: ["Read one line. If it is a whole number, print it multiplied by 2. If it isn't, print not a number.", "Прочитайте строку. Если это целое число, выведите его, умноженное на 2. Если нет, выведите not a number.", "Bir qator o‘qing. Butun son bo‘lsa, 2 ga ko‘paytirib chiqaring. Bo‘lmasa, not a number chiqaring."], start: "text = input()\n", tests: [["21", "42"], ["cat", "not a number"], ["-5", "-10"]], hint: ["Put print(int(text) * 2) into try and the message into except ValueError.", "Поставьте print(int(text) * 2) в try, а сообщение в except ValueError.", "print(int(text) * 2) ni try ga, xabarni except ValueError ga qo‘ying."], solution: 'text = input()\ntry:\n    print(int(text) * 2)\nexcept ValueError:\n    print("not a number")' },
          ],
        },
        {
          slug: "modules",
          title: ["Ready-made tools: import", "Готовые инструменты: import", "Tayyor asboblar: import"],
          goal: ["Use what others have already written.", "Пользоваться тем, что уже написали другие.", "Boshqalar yozib qo‘ygan narsadan foydalanish."],
          blocks: [
            { p: [
              "Python comes with a large box of tools. `import` takes one out: `math` for calculations, `random` for chance, `datetime` for dates.",
              "Вместе с Python идёт большой ящик инструментов. `import` достаёт нужный: `math` для вычислений, `random` для случайности, `datetime` для дат.",
              "Python bilan katta asboblar qutisi keladi. `import` keraklisini oladi: hisob uchun `math`, tasodif uchun `random`, sana uchun `datetime`.",
            ] },
            { code: 'import math\nimport random\nfrom datetime import date\n\nprint(math.sqrt(144), math.pi)\nprint(random.randint(1, 6))                  # a dice\nprint(random.choice(["tea", "coffee"]))\nprint((date(2027, 3, 21) - date(2026, 12, 26)).days, "days until Navruz")' },
            { p: [
              "Run it a few times: the dice will change. Other tools from the internet are installed with `pip`, but that is for a computer.",
              "Запустите несколько раз: кубик будет меняться. Другие инструменты из интернета ставят через `pip`, но это уже на компьютере.",
              "Bir necha marta ishga tushiring: kubik o‘zgaradi. Internetdagi boshqa asboblar `pip` bilan o‘rnatiladi, lekin bu kompyuterda.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["How do you get a random whole number from 1 to 10?", "Как получить случайное целое число от 1 до 10?", "1 dan 10 gacha tasodifiy butun son qanday olinadi?"], options: ["random.randint(1, 10)", "random(1, 10)", "math.random(10)", "import 1, 10"], why: ["randint includes both ends.", "randint включает оба конца.", "randint ikkala chetini ham oladi."] },
            { kind: "python", q: ["Read the two short sides of a right triangle, each from a new line. Print the longest side with two digits after the point: c = √(a² + b²).", "Прочитайте два катета прямоугольного треугольника с новых строк. Выведите гипотенузу с двумя цифрами после точки: c = √(a² + b²).", "To‘g‘ri burchakli uchburchakning ikki katetini yangi qatorlardan o‘qing. Gipotenuzani nuqtadan keyin ikki raqam bilan chiqaring: c = √(a² + b²)."], start: "import math\n\na = float(input())\nb = float(input())\n", tests: [["3\n4", "5.00"], ["1\n1", "1.41"], ["5\n12", "13.00"]], hint: ["math.sqrt(a ** 2 + b ** 2), then f\"{c:.2f}\"", "math.sqrt(a ** 2 + b ** 2), потом f\"{c:.2f}\"", "math.sqrt(a ** 2 + b ** 2), keyin f\"{c:.2f}\""], solution: 'import math\n\na = float(input())\nb = float(input())\nc = math.sqrt(a ** 2 + b ** 2)\nprint(f"{c:.2f}")' },
          ],
        },
        {
          slug: "classes",
          title: ["Your own kind of thing: class", "Свой вид вещей: class", "O‘z narsangiz turi: class"],
          goal: ["Keep data and actions together.", "Держать данные и действия вместе.", "Ma’lumot va amallarni birga saqlash."],
          blocks: [
            { p: [
              "A class is a drawing, an object is a house built from it. Each house has its own address, though the drawing is the same.\n`__init__` runs when an object is made; `self` is this very object.",
              "Класс это чертёж, а объект — построенный по нему дом. У каждого дома свой адрес, хотя чертёж один.\n`__init__` срабатывает при создании объекта, а `self` это сам объект.",
              "Klass chizma, obyekt esa u bo‘yicha qurilgan uy. Chizma bitta bo‘lsa ham har uyning o‘z manzili bor.\n`__init__` obyekt yaratilganda ishlaydi, `self` shu obyektning o‘zi.",
            ] },
            { code: 'class Account:\n    def __init__(self, owner, money=0):\n        self.owner = owner\n        self.money = money\n\n    def add(self, amount):\n        self.money += amount\n\n    def take(self, amount):\n        if amount > self.money:\n            print("Not enough money")\n            return\n        self.money -= amount\n\na = Account("Aziz", 100)\nb = Account("Lola")\na.add(50)\nb.take(10)\nprint(a.owner, a.money)\nprint(b.owner, b.money)' },
            { note: [
              "You have used classes from the first day: `\"text\".upper()` and `list.append()` are methods too.",
              "Классами вы пользуетесь с первого дня: `\"text\".upper()` и `list.append()` тоже методы.",
              "Klasslardan birinchi kundan foydalanasiz: `\"text\".upper()` va `list.append()` ham metod.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What is self?", "Что такое self?", "self nima?"], options: [["the object whose method was called", "объект, у которого вызвали метод", "metodi chaqirilgan obyekt"], ["the name of the class", "имя класса", "klass nomi"], ["the whole program", "вся программа", "butun dastur"], ["an ordinary number", "обычное число", "oddiy son"]], why: ["In a.add(50) self is a, in b.take(10) it is b.", "В a.add(50) self это a, а в b.take(10) это b.", "a.add(50) da self bu a, b.take(10) da esa b."] },
            { kind: "python", q: ["Write a class Counter: it starts with value 0, the method up() adds 1 and the method reset() makes it 0 again.", "Напишите класс Counter: вначале value равно 0, метод up() прибавляет 1, а reset() снова делает 0.", "Counter klassini yozing: boshida value 0, up() metodi 1 qo‘shadi, reset() yana 0 qiladi."], start: "# write the class here\n\n\nc = Counter()\nc.up()\nc.up()\nprint(c.value)\nc.reset()\nprint(c.value)\nc.up()\nprint(c.value)", tests: [["", "2\n0\n1"]], hint: ["In __init__(self): self.value = 0. In up(self): self.value += 1.", "В __init__(self): self.value = 0. В up(self): self.value += 1.", "__init__(self) da: self.value = 0. up(self) da: self.value += 1."], solution: "class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def up(self):\n        self.value += 1\n\n    def reset(self):\n        self.value = 0\n\n\nc = Counter()\nc.up()\nc.up()\nprint(c.value)\nc.reset()\nprint(c.value)\nc.up()\nprint(c.value)" },
          ],
        },
        {
          slug: "project-game",
          title: ["Project: guess the number", "Проект: угадай число", "Loyiha: sonni top"],
          goal: ["Put everything together in a game.", "Соединить всё в одной игре.", "Hammasini bitta o‘yinda birlashtirish."],
          blocks: [
            { p: [
              "A project is easier in small steps. First make the simplest version that works, then add to it.\nHere the computer thinks of a number and we have a list of guesses.",
              "Проект легче делать маленькими шагами. Сначала самая простая рабочая версия, потом добавляем.\nЗдесь компьютер загадывает число, а догадки мы вписываем в поле ниже.",
              "Loyihani kichik qadamlar bilan qilish oson. Avval ishlaydigan eng oddiy varianti, keyin qo‘shib boramiz.\nBu yerda kompyuter son o‘ylaydi, taxminlarni esa pastdagi maydonga yozamiz.",
            ] },
            { code: 'import random\n\nsecret = random.randint(1, 10)\ntries = 0\n\nwhile tries < 3:\n    guess = int(input("Your guess: "))\n    tries += 1\n    if guess == secret:\n        print("Yes! Tries:", tries)\n        break\n    elif guess < secret:\n        print("Higher")\n    else:\n        print("Lower")\nelse:\n    print("It was", secret)' },
            { p: [
              "`else` after a loop works if there was no `break`.\nIdeas for you: count points, let the player choose the range, give a hint whether the number is even.",
              "`else` после цикла срабатывает, если не было `break`.\nИдеи: считать очки, дать выбрать диапазон, подсказывать, чётное ли число.",
              "Sikldan keyingi `else` `break` bo‘lmaganda ishlaydi.\nG‘oyalar: ochko sanash, oraliqni tanlatish, son juftligini aytib berish.",
            ] },
          ],
          checks: [
            { kind: "python", q: ["The first line is the secret number, the next lines are guesses. For each guess print higher, lower or yes. After yes, print the number of tries and stop.", "Первая строка это загаданное число, дальше идут догадки. Для каждой выведите higher (надо больше), lower (надо меньше) или yes. После yes выведите число попыток и остановитесь.", "Birinchi qator yashirin son, keyin taxminlar. Har biri uchun higher (kattaroq), lower (kichikroq) yoki yes chiqaring. yes dan keyin urinishlar sonini chiqarib to‘xtang."], start: "secret = int(input())\ntries = 0\n", tests: [["7\n3\n9\n7", "higher\nlower\nyes\n3"], ["5\n5", "yes\n1"], ["1\n10\n4\n2\n1", "lower\nlower\nlower\nyes\n4"]], hint: ["while True: read the guess, tries += 1, then if / elif / else with break after yes.", "while True: прочитать догадку, tries += 1, затем if / elif / else и break после yes.", "while True: taxminni o‘qing, tries += 1, keyin if / elif / else va yes dan keyin break."], solution: 'secret = int(input())\ntries = 0\nwhile True:\n    guess = int(input())\n    tries += 1\n    if guess == secret:\n        print("yes")\n        print(tries)\n        break\n    elif guess < secret:\n        print("higher")\n    else:\n        print("lower")' },
          ],
        },
        {
          slug: "project-shop",
          title: ["Project: a shop receipt", "Проект: чек магазина", "Loyiha: do‘kon cheki"],
          goal: ["Work with real data.", "Поработать с настоящими данными.", "Haqiqiy ma’lumot bilan ishlash."],
          blocks: [
            { p: [
              "Almost every program does three things: reads data, does something with it and shows the result. Give each part its own function, and the program will read like a plan.",
              "Почти любая программа делает три вещи: читает данные, что-то с ними делает и показывает результат. Дайте каждой части свою функцию, и программа читается как план.",
              "Deyarli har bir dastur uch ish qiladi: ma’lumotni o‘qiydi, u bilan ishlaydi va natijani ko‘rsatadi. Har qismga alohida funksiya bering, dastur reja kabi o‘qiladi.",
            ] },
            { code: 'PRICES = {"bread": 4000, "milk": 12000, "tea": 25000}\n\ndef total(basket):\n    return sum(PRICES[item] * n for item, n in basket.items())\n\ndef show(basket):\n    for item, n in basket.items():\n        print(f"{item:<8}{n:>3} x {PRICES[item]:>6}")\n    print("-" * 20)\n    print(f"{\'Total\':<8}{total(basket):>12}")\n\nshow({"bread": 2, "tea": 1})' },
            { p: [
              "`{item:<8}` takes eight places and presses the text to the left, `:>6` to the right. That is how columns are made.",
              "`{item:<8}` занимает восемь мест и прижимает текст влево, `:>6` вправо. Так получаются колонки.",
              "`{item:<8}` sakkiz joy egallab, matnni chapga, `:>6` esa o‘ngga suradi. Ustunlar shunday chiqadi.",
            ] },
          ],
          checks: [
            { kind: "python", q: ["Each line is: name price amount. The word end finishes the list. Print the sum. If the sum is 100000 or more, take off 10 percent. Print a whole number.\nbread 4000 2\nmilk 12000 1\nend\ngives 20000", "В каждой строке: название цена количество. Слово end завершает список. Выведите сумму. Если она 100000 или больше, вычтите 10 процентов. Выведите целое число.\nbread 4000 2\nmilk 12000 1\nend\nдаёт 20000", "Har qatorda: nomi narxi soni. end so‘zi ro‘yxatni tugatadi. Summani chiqaring. U 100000 yoki ko‘p bo‘lsa, 10 foiz ayiring. Butun son chiqaring.\nbread 4000 2\nmilk 12000 1\nend\n20000 beradi"], start: "total = 0\n", tests: [["bread 4000 2\nmilk 12000 1\nend", "20000"], ["tv 200000 1\nend", "180000"], ["pen 1000 100\nend", "90000"], ["end", "0"]], hint: ["name, price, amount = line.split(). Then total += int(price) * int(amount). For the discount: total * 90 // 100.", "name, price, amount = line.split(). Затем total += int(price) * int(amount). Скидка: total * 90 // 100.", "name, price, amount = line.split(). Keyin total += int(price) * int(amount). Chegirma: total * 90 // 100."], solution: 'total = 0\nwhile True:\n    line = input()\n    if line == "end":\n        break\n    name, price, amount = line.split()\n    total += int(price) * int(amount)\nif total >= 100000:\n    total = total * 90 // 100\nprint(total)' },
          ],
        },
      ],
    },
  ],
};
