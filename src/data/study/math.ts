import type { Course } from "./types";

export const MATH: Course = {
  slug: "math",
  title: ["Mathematics", "Математика", "Matematika"],
  description: [
    "From fractions to logarithms and probability, the topics that school exams and the SAT ask about.",
    "От дробей до логарифмов и вероятности: темы школьных экзаменов и SAT.",
    "Kasrlardan logarifm va ehtimolgacha: maktab imtihonlari va SAT mavzulari.",
  ],
  units: [
    {
      title: ["Numbers", "Числа", "Sonlar"],
      lessons: [
        {
          slug: "fractions",
          title: ["Fractions", "Дроби", "Kasrlar"],
          goal: ["Add, multiply and divide parts.", "Складывать, умножать и делить части.", "Qismlarni qo‘shish, ko‘paytirish va bo‘lish."],
          blocks: [
            { p: [
              "3/4 means: cut into 4 equal parts and take 3. If you multiply the top and the bottom by the same number, the fraction doesn't change: 3/4 = 6/8 = 75/100.",
              "3/4 значит: разрезать на 4 равные части и взять 3. Если умножить верх и низ на одно число, дробь не изменится: 3/4 = 6/8 = 75/100.",
              "3/4 degani: 4 teng qismga bo‘lib, 3 tasini olish. Surat va maxrajni bir songa ko‘paytirsangiz, kasr o‘zgarmaydi: 3/4 = 6/8 = 75/100.",
            ] },
            { p: [
              "Adding: first make the bottoms equal.\n1/2 + 1/3 = 3/6 + 2/6 = 5/6\n\nMultiplying: top by top, bottom by bottom.\n2/3 · 4/5 = 8/15\n\nDividing: turn the second fraction upside down and multiply.\n2/3 : 4/5 = 2/3 · 5/4 = 10/12 = 5/6",
              "Сложение: сначала сделать одинаковые знаменатели.\n1/2 + 1/3 = 3/6 + 2/6 = 5/6\n\nУмножение: верх на верх, низ на низ.\n2/3 · 4/5 = 8/15\n\nДеление: вторую дробь перевернуть и умножить.\n2/3 : 4/5 = 2/3 · 5/4 = 10/12 = 5/6",
              "Qo‘shish: avval maxrajlarni tenglang.\n1/2 + 1/3 = 3/6 + 2/6 = 5/6\n\nKo‘paytirish: surat suratga, maxraj maxrajga.\n2/3 · 4/5 = 8/15\n\nBo‘lish: ikkinchi kasrni ag‘darib ko‘paytiring.\n2/3 : 4/5 = 2/3 · 5/4 = 10/12 = 5/6",
            ] },
            { note: [
              "Never add the bottoms. 1/2 + 1/2 is a whole, not 2/4.",
              "Никогда не складывайте знаменатели. 1/2 + 1/2 это целое, а не 2/4.",
              "Maxrajlarni hech qachon qo‘shmang. 1/2 + 1/2 bu butun, 2/4 emas.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["3/4 + 1/6 = ?  Write a fraction, for example 5/6.", "3/4 + 1/6 = ?  Запишите дробью, например 5/6.", "3/4 + 1/6 = ?  Kasr bilan yozing, masalan 5/6."], answer: 11 / 12, why: ["9/12 + 2/12 = 11/12", "9/12 + 2/12 = 11/12", "9/12 + 2/12 = 11/12"] },
            { kind: "number", q: ["What is 2/5 of 60?", "Сколько будет 2/5 от 60?", "60 ning 2/5 qismi nechta?"], answer: 24, why: ["60 : 5 = 12, and two such parts are 24.", "60 : 5 = 12, а две такие части 24.", "60 : 5 = 12, ikki qism 24."] },
            { kind: "number", q: ["A jug holds 3/4 of a litre. How many glasses of 1/8 of a litre are in it?", "В кувшине 3/4 литра. Сколько в нём стаканов по 1/8 литра?", "Ko‘zada 3/4 litr bor. Unda 1/8 litrli nechta stakan bor?"], answer: 6, why: ["3/4 : 1/8 = 3/4 · 8 = 6", "3/4 : 1/8 = 3/4 · 8 = 6", "3/4 : 1/8 = 3/4 · 8 = 6"] },
          ],
        },
        {
          slug: "percent",
          title: ["Percent", "Проценты", "Foizlar"],
          goal: ["Calculate discounts, growth and tax.", "Считать скидки, рост и налоги.", "Chegirma, o‘sish va soliqni hisoblash."],
          blocks: [
            { p: [
              "A percent is a hundredth: 15% = 15/100 = 0.15. To find 15% of a number, multiply it by 0.15.\n\n15% of 80 000 is 80 000 · 0.15 = 12 000",
              "Процент это сотая часть: 15% = 15/100 = 0,15. Чтобы найти 15% от числа, умножьте его на 0,15.\n\n15% от 80 000 это 80 000 · 0,15 = 12 000",
              "Foiz yuzdan bir qism: 15% = 15/100 = 0,15. Sonning 15% ini topish uchun uni 0,15 ga ko‘paytiring.\n\n80 000 ning 15% i 80 000 · 0,15 = 12 000",
            ] },
            { p: [
              "Think in one step. After a 20% discount 80% is left: multiply by 0.8. After a rise of 5%, multiply by 1.05.\n\nTo go back, divide. A jacket costs 240 000 after a 20% discount. Before it was 240 000 : 0.8 = 300 000.",
              "Считайте в один шаг. После скидки 20% остаётся 80%: умножаем на 0,8. После роста на 5% умножаем на 1,05.\n\nЧтобы вернуться назад, делите. Куртка со скидкой 20% стоит 240 000. Раньше она стоила 240 000 : 0,8 = 300 000.",
              "Bir qadamda hisoblang. 20% chegirmadan keyin 80% qoladi: 0,8 ga ko‘paytiring. 5% o‘sishdan keyin 1,05 ga ko‘paytiring.\n\nOrqaga qaytish uchun bo‘ling. Kurtka 20% chegirma bilan 240 000. Avval 240 000 : 0,8 = 300 000 bo‘lgan.",
            ] },
            { note: [
              "+10% and then −10% isn't zero: 100 → 110 → 99. The second percent is taken from another number.",
              "+10%, а потом −10% это не ноль: 100 → 110 → 99. Второй процент берут уже от другого числа.",
              "+10%, keyin −10% nol emas: 100 → 110 → 99. Ikkinchi foiz boshqa sondan olinadi.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["A phone costs 3 000 000 sum. What is the price after a 15% discount?", "Телефон стоит 3 000 000 сумов. Сколько он стоит со скидкой 15%?", "Telefon 3 000 000 so‘m. 15% chegirma bilan narxi qancha?"], answer: 2550000, why: ["3 000 000 · 0.85 = 2 550 000", "3 000 000 · 0,85 = 2 550 000", "3 000 000 · 0,85 = 2 550 000"] },
            { kind: "number", q: ["12 pupils out of 40 are ill. What percent is it?", "Болеют 12 учеников из 40. Сколько это процентов?", "40 o‘quvchidan 12 tasi kasal. Bu necha foiz?"], answer: 30, why: ["12 : 40 = 0.3 = 30%", "12 : 40 = 0,3 = 30%", "12 : 40 = 0,3 = 30%"] },
            { kind: "number", q: ["The price rose by 25% and became 500. What was it before?", "Цена выросла на 25% и стала 500. Какой она была?", "Narx 25% ga oshib, 500 bo‘ldi. Avval qancha edi?"], answer: 400, why: ["500 : 1.25 = 400", "500 : 1,25 = 400", "500 : 1,25 = 400"] },
          ],
        },
        {
          slug: "negative-order",
          title: ["Minus and the order of actions", "Минус и порядок действий", "Minus va amallar tartibi"],
          goal: ["Not get lost among signs and brackets.", "Не запутаться в знаках и скобках.", "Ishora va qavslarda adashmaslik."],
          blocks: [
            { p: [
              "The order: brackets, then powers, then multiplication and division from left to right, then addition and subtraction from left to right.\n\n20 − 2 · 3² = 20 − 2 · 9 = 20 − 18 = 2",
              "Порядок: скобки, потом степени, потом умножение и деление слева направо, потом сложение и вычитание слева направо.\n\n20 − 2 · 3² = 20 − 2 · 9 = 20 − 18 = 2",
              "Tartib: qavs, keyin daraja, keyin ko‘paytirish va bo‘lish chapdan o‘ngga, keyin qo‘shish va ayirish chapdan o‘ngga.\n\n20 − 2 · 3² = 20 − 2 · 9 = 20 − 18 = 2",
            ] },
            { p: [
              "Signs in multiplication and division: equal signs give plus, different ones give minus.\n(−4) · (−5) = 20,  (−12) : 3 = −4\n\nTo subtract a negative number means to add: 7 − (−3) = 10.\nA minus before brackets changes every sign inside: −(a − b) = −a + b.",
              "Знаки при умножении и делении: одинаковые дают плюс, разные дают минус.\n(−4) · (−5) = 20,  (−12) : 3 = −4\n\nВычесть отрицательное значит прибавить: 7 − (−3) = 10.\nМинус перед скобками меняет каждый знак внутри: −(a − b) = −a + b.",
              "Ko‘paytirish va bo‘lishda: bir xil ishora plyus, har xil ishora minus beradi.\n(−4) · (−5) = 20,  (−12) : 3 = −4\n\nManfiy sonni ayirish qo‘shish demakdir: 7 − (−3) = 10.\nQavs oldidagi minus ichidagi har ishorani o‘zgartiradi: −(a − b) = −a + b.",
            ] },
            { note: [
              "−3² = −9, but (−3)² = 9. Without brackets the power belongs only to the 3.",
              "−3² = −9, но (−3)² = 9. Без скобок степень относится только к тройке.",
              "−3² = −9, lekin (−3)² = 9. Qavssiz daraja faqat 3 ga tegishli.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["18 − 6 : 2 · 3 = ?", "18 − 6 : 2 · 3 = ?", "18 − 6 : 2 · 3 = ?"], answer: 9, why: ["6 : 2 = 3, then 3 · 3 = 9, and 18 − 9 = 9.", "6 : 2 = 3, потом 3 · 3 = 9, и 18 − 9 = 9.", "6 : 2 = 3, keyin 3 · 3 = 9, 18 − 9 = 9."] },
            { kind: "number", q: ["(−2)³ + 5 · (−1) = ?", "(−2)³ + 5 · (−1) = ?", "(−2)³ + 5 · (−1) = ?"], answer: -13, why: ["−8 + (−5) = −13", "−8 + (−5) = −13", "−8 + (−5) = −13"] },
            { kind: "number", q: ["In the morning it was −7°, by noon it was 12 degrees warmer, and by evening 9 degrees colder. What is the temperature in the evening?", "Утром было −7°, к полудню стало теплее на 12 градусов, а к вечеру холоднее на 9. Сколько градусов вечером?", "Ertalab −7° edi, tushda 12 daraja isidi, kechqurun 9 daraja sovidi. Kechqurun necha daraja?"], answer: -4, why: ["−7 + 12 − 9 = −4", "−7 + 12 − 9 = −4", "−7 + 12 − 9 = −4"] },
          ],
        },
        {
          slug: "powers-roots",
          title: ["Powers and roots", "Степени и корни", "Daraja va ildizlar"],
          goal: ["Work with very large and very small numbers.", "Работать с очень большими и маленькими числами.", "Juda katta va juda kichik sonlar bilan ishlash."],
          blocks: [
            { p: [
              "2⁵ is 2 multiplied by itself five times: 32. If the base is the same:\naᵐ · aⁿ = aᵐ⁺ⁿ      2³ · 2⁴ = 2⁷\naᵐ : aⁿ = aᵐ⁻ⁿ      5⁶ : 5⁴ = 5² = 25\n(aᵐ)ⁿ = aᵐⁿ         (3²)³ = 3⁶\na⁰ = 1,  a⁻ⁿ = 1/aⁿ      2⁻³ = 1/8",
              "2⁵ это пять двоек, перемноженных вместе: 32. Если основание одно:\naᵐ · aⁿ = aᵐ⁺ⁿ      2³ · 2⁴ = 2⁷\naᵐ : aⁿ = aᵐ⁻ⁿ      5⁶ : 5⁴ = 5² = 25\n(aᵐ)ⁿ = aᵐⁿ         (3²)³ = 3⁶\na⁰ = 1,  a⁻ⁿ = 1/aⁿ      2⁻³ = 1/8",
              "2⁵ beshta ikkining ko‘paytmasi: 32. Asos bir xil bo‘lsa:\naᵐ · aⁿ = aᵐ⁺ⁿ      2³ · 2⁴ = 2⁷\naᵐ : aⁿ = aᵐ⁻ⁿ      5⁶ : 5⁴ = 5² = 25\n(aᵐ)ⁿ = aᵐⁿ         (3²)³ = 3⁶\na⁰ = 1,  a⁻ⁿ = 1/aⁿ      2⁻³ = 1/8",
            ] },
            { p: [
              "A square root asks: which number was squared? √49 = 7, because 7² = 49.\nA root can be simplified by taking out a square: √72 = √(36 · 2) = 6√2.",
              "Квадратный корень спрашивает: какое число возвели в квадрат? √49 = 7, потому что 7² = 49.\nКорень упрощают, вынося квадрат: √72 = √(36 · 2) = 6√2.",
              "Kvadrat ildiz so‘raydi: qaysi son kvadratga ko‘tarilgan? √49 = 7, chunki 7² = 49.\nIldizni kvadratni chiqarib soddalashtiriladi: √72 = √(36 · 2) = 6√2.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["(2³)² : 2⁴ = ?", "(2³)² : 2⁴ = ?", "(2³)² : 2⁴ = ?"], answer: 4, why: ["2⁶ : 2⁴ = 2² = 4", "2⁶ : 2⁴ = 2² = 4", "2⁶ : 2⁴ = 2² = 4"] },
            { kind: "number", q: ["√(9 · 16) = ?", "√(9 · 16) = ?", "√(9 · 16) = ?"], answer: 12, why: ["√9 · √16 = 3 · 4 = 12", "√9 · √16 = 3 · 4 = 12", "√9 · √16 = 3 · 4 = 12"] },
            { kind: "choice", q: ["Which one is equal to √50?", "Что равно √50?", "Qaysi biri √50 ga teng?"], options: ["5√2", "25√2", "10√5", "2√5"], why: ["50 = 25 · 2, and √25 = 5.", "50 = 25 · 2, а √25 = 5.", "50 = 25 · 2, √25 = 5."] },
          ],
        },
      ],
    },
    {
      title: ["Algebra", "Алгебра", "Algebra"],
      lessons: [
        {
          slug: "linear-equations",
          title: ["Equations with x", "Уравнения с x", "x li tenglamalar"],
          goal: ["Find the unknown number.", "Найти неизвестное число.", "Noma’lum sonni topish."],
          blocks: [
            { p: [
              "An equation is a pair of scales in balance. You may do anything, as long as you do it on both sides.\n\n5x − 7 = 2x + 8\n3x − 7 = 8        (took 2x from both sides)\n3x = 15           (added 7 to both sides)\nx = 5             (divided by 3)\n\nCheck: 5 · 5 − 7 = 18 and 2 · 5 + 8 = 18.",
              "Уравнение это весы в равновесии. Делать можно что угодно, лишь бы с обеими сторонами.\n\n5x − 7 = 2x + 8\n3x − 7 = 8        (отняли 2x с обеих сторон)\n3x = 15           (прибавили 7)\nx = 5             (разделили на 3)\n\nПроверка: 5 · 5 − 7 = 18 и 2 · 5 + 8 = 18.",
              "Tenglama muvozanatdagi tarozi. Istalgan amalni bajarish mumkin, faqat ikkala tomonda.\n\n5x − 7 = 2x + 8\n3x − 7 = 8        (ikki tomondan 2x ayirdik)\n3x = 15           (7 qo‘shdik)\nx = 5             (3 ga bo‘ldik)\n\nTekshirish: 5 · 5 − 7 = 18 va 2 · 5 + 8 = 18.",
            ] },
            { p: [
              "If there are brackets, open them first. If there are fractions, multiply everything by the common bottom.\n\nx/2 + x/3 = 10   |· 6\n3x + 2x = 60,  x = 12",
              "Есть скобки: сначала раскройте. Есть дроби: умножьте всё на общий знаменатель.\n\nx/2 + x/3 = 10   |· 6\n3x + 2x = 60,  x = 12",
              "Qavs bo‘lsa, avval oching. Kasr bo‘lsa, hammasini umumiy maxrajga ko‘paytiring.\n\nx/2 + x/3 = 10   |· 6\n3x + 2x = 60,  x = 12",
            ] },
          ],
          checks: [
            { kind: "number", q: ["7x − 4 = 3x + 20.  x = ?", "7x − 4 = 3x + 20.  x = ?", "7x − 4 = 3x + 20.  x = ?"], answer: 6, why: ["4x = 24, so x = 6.", "4x = 24, значит x = 6.", "4x = 24, demak x = 6."] },
            { kind: "number", q: ["3(x − 2) = 2(x + 5).  x = ?", "3(x − 2) = 2(x + 5).  x = ?", "3(x − 2) = 2(x + 5).  x = ?"], answer: 16, why: ["3x − 6 = 2x + 10, x = 16.", "3x − 6 = 2x + 10, x = 16.", "3x − 6 = 2x + 10, x = 16."] },
            { kind: "number", q: ["A father is 3 times as old as his son, and together they are 52. How old is the son?", "Отец втрое старше сына, а вместе им 52 года. Сколько лет сыну?", "Ota o‘g‘lidan 3 marta katta, birga 52 yosh. O‘g‘il necha yoshda?"], answer: 13, why: ["x + 3x = 52, x = 13.", "x + 3x = 52, x = 13.", "x + 3x = 52, x = 13."] },
          ],
        },
        {
          slug: "line",
          title: ["A straight line: y = kx + b", "Прямая: y = kx + b", "To‘g‘ri chiziq: y = kx + b"],
          goal: ["See an equation as a picture.", "Увидеть уравнение как картинку.", "Tenglamani rasm sifatida ko‘rish."],
          blocks: [
            { p: [
              "Move the sliders. What does k change, and what does b?",
              "Подвигайте ползунки. Что меняет k, а что b?",
              "Surgichlarni suring. k nimani, b nimani o‘zgartiradi?",
            ] },
            { widget: "line" },
            { p: [
              "k is the slope: how far the line goes up when x grows by 1. If k is negative, the line goes down.\nb is where the line crosses the y-axis.\n\nThe slope through two points: k = (y₂ − y₁) / (x₂ − x₁).\nThrough (1; 2) and (3; 8): k = 6/2 = 3, and b = 2 − 3 · 1 = −1, so y = 3x − 1.",
              "k это наклон: на сколько прямая поднимается, когда x растёт на 1. Если k отрицательный, прямая идёт вниз.\nb это место, где прямая пересекает ось y.\n\nНаклон по двум точкам: k = (y₂ − y₁) / (x₂ − x₁).\nЧерез (1; 2) и (3; 8): k = 6/2 = 3, b = 2 − 3 · 1 = −1, значит y = 3x − 1.",
              "k qiyalik: x 1 ga oshganda chiziq qancha ko‘tariladi. k manfiy bo‘lsa, chiziq pastga tushadi.\nb chiziq y o‘qini kesadigan joy.\n\nIkki nuqta bo‘yicha qiyalik: k = (y₂ − y₁) / (x₂ − x₁).\n(1; 2) va (3; 8) orqali: k = 6/2 = 3, b = 2 − 3 · 1 = −1, demak y = 3x − 1.",
            ] },
            { note: [
              "Parallel lines have the same k. For perpendicular ones k₁ · k₂ = −1.",
              "У параллельных прямых одинаковый k. У перпендикулярных k₁ · k₂ = −1.",
              "Parallel chiziqlarda k bir xil. Perpendikulyarlarda k₁ · k₂ = −1.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["Find the slope of the line through (2; 1) and (6; 9).", "Найдите наклон прямой через (2; 1) и (6; 9).", "(2; 1) va (6; 9) orqali o‘tgan chiziq qiyaligini toping."], answer: 2, why: ["(9 − 1) / (6 − 2) = 8/4 = 2", "(9 − 1) / (6 − 2) = 8/4 = 2", "(9 − 1) / (6 − 2) = 8/4 = 2"] },
            { kind: "number", q: ["Where does y = 2x − 6 cross the x-axis? Write x.", "Где прямая y = 2x − 6 пересекает ось x? Напишите x.", "y = 2x − 6 chizig‘i x o‘qini qayerda kesadi? x ni yozing."], answer: 3, why: ["On the x-axis y = 0: 2x = 6, x = 3.", "На оси x y = 0: 2x = 6, x = 3.", "x o‘qida y = 0: 2x = 6, x = 3."] },
            { kind: "choice", q: ["Which line is parallel to y = 4x + 1?", "Какая прямая параллельна y = 4x + 1?", "Qaysi chiziq y = 4x + 1 ga parallel?"], options: ["y = 4x − 7", "y = −4x + 1", "y = x + 4", "y = 0.25x + 1"], why: ["The slopes are the same: 4.", "Наклоны одинаковы: 4.", "Qiyaliklar bir xil: 4."] },
          ],
        },
        {
          slug: "systems",
          title: ["Two unknowns", "Два неизвестных", "Ikki noma’lum"],
          goal: ["Solve a system of equations.", "Решить систему уравнений.", "Tenglamalar sistemasini yechish."],
          blocks: [
            { p: [
              "Two unknowns need two equations.\n\nSubstitution: express one through the other.\ny = x + 1,  2x + y = 10  →  2x + x + 1 = 10  →  x = 3, y = 4",
              "Для двух неизвестных нужны два уравнения.\n\nПодстановка: выразить одно через другое.\ny = x + 1,  2x + y = 10  →  2x + x + 1 = 10  →  x = 3, y = 4",
              "Ikki noma’lumga ikki tenglama kerak.\n\nO‘rniga qo‘yish: birini ikkinchisi orqali ifodalash.\ny = x + 1,  2x + y = 10  →  2x + x + 1 = 10  →  x = 3, y = 4",
            ] },
            { p: [
              "Addition: make one unknown disappear.\n3x + 2y = 16\n5x − 2y = 8\n8x = 24  →  x = 3, and then 9 + 2y = 16, y = 3.5\n\nOn a graph the answer is the point where two lines meet. Parallel lines have no solution.",
              "Сложение: сделать так, чтобы одно неизвестное исчезло.\n3x + 2y = 16\n5x − 2y = 8\n8x = 24  →  x = 3, тогда 9 + 2y = 16, y = 3,5\n\nНа графике ответ это точка, где встречаются две прямые. У параллельных решения нет.",
              "Qo‘shish: bitta noma’lumni yo‘qotish.\n3x + 2y = 16\n5x − 2y = 8\n8x = 24  →  x = 3, keyin 9 + 2y = 16, y = 3,5\n\nGrafikda javob ikki chiziq uchrashgan nuqta. Parallel chiziqlarda yechim yo‘q.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["x + y = 12,  x − y = 4.  x = ?", "x + y = 12,  x − y = 4.  x = ?", "x + y = 12,  x − y = 4.  x = ?"], answer: 8, why: ["Add them: 2x = 16.", "Сложим: 2x = 16.", "Qo‘shamiz: 2x = 16."] },
            { kind: "number", q: ["2 pens and 1 notebook cost 11 000. 1 pen and 1 notebook cost 8 000. How much is a pen?", "2 ручки и 1 тетрадь стоят 11 000. 1 ручка и 1 тетрадь стоят 8 000. Сколько стоит ручка?", "2 ruchka va 1 daftar 11 000. 1 ruchka va 1 daftar 8 000. Ruchka qancha?"], answer: 3000, why: ["Subtract the second purchase from the first: one pen is left.", "Вычтите вторую покупку из первой: останется одна ручка.", "Birinchi xariddan ikkinchisini ayiring: bitta ruchka qoladi."] },
            { kind: "number", q: ["In a yard there are hens and sheep: 20 heads and 56 legs. How many sheep?", "Во дворе куры и овцы: 20 голов и 56 ног. Сколько овец?", "Hovlida tovuq va qo‘ylar bor: 20 bosh va 56 oyoq. Nechta qo‘y?"], answer: 8, why: ["h + s = 20, 2h + 4s = 56. So 2s = 56 − 40 = 16, s = 8.", "k + o = 20, 2k + 4o = 56. Значит, 2o = 56 − 40 = 16, o = 8.", "t + q = 20, 2t + 4q = 56. Demak 2q = 56 − 40 = 16, q = 8."] },
          ],
        },
        {
          slug: "inequalities",
          title: ["Inequalities", "Неравенства", "Tengsizliklar"],
          goal: ["Find not one number but a whole interval.", "Найти не одно число, а целый промежуток.", "Bitta son emas, butun oraliqni topish."],
          blocks: [
            { p: [
              "An inequality is solved like an equation, with one exception: if you multiply or divide by a negative number, the sign turns round.\n\n−2x + 3 < 11\n−2x < 8\nx > −4",
              "Неравенство решают как уравнение, с одним исключением: при умножении или делении на отрицательное число знак переворачивается.\n\n−2x + 3 < 11\n−2x < 8\nx > −4",
              "Tengsizlik tenglamadek yechiladi, bitta istisno bor: manfiy songa ko‘paytirsangiz yoki bo‘lsangiz, belgi teskari bo‘ladi.\n\n−2x + 3 < 11\n−2x < 8\nx > −4",
            ] },
            { p: [
              "Why? 2 < 5, but −2 > −5.\n\nModulus is the distance from zero: |x| < 3 means −3 < x < 3, and |x| > 3 means x < −3 or x > 3.",
              "Почему? 2 < 5, но −2 > −5.\n\nМодуль это расстояние от нуля: |x| < 3 значит −3 < x < 3, а |x| > 3 значит x < −3 или x > 3.",
              "Nega? 2 < 5, lekin −2 > −5.\n\nModul noldan masofa: |x| < 3 bu −3 < x < 3, |x| > 3 esa x < −3 yoki x > 3.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Solve: 5 − 3x ≥ 20", "Решите: 5 − 3x ≥ 20", "Yeching: 5 − 3x ≥ 20"], options: ["x ≤ −5", "x ≥ −5", "x ≤ 5", "x ≥ 5"], why: ["−3x ≥ 15. We divide by −3 and turn the sign round.", "−3x ≥ 15. Делим на −3 и переворачиваем знак.", "−3x ≥ 15. −3 ga bo‘lamiz va belgini teskari qilamiz."] },
            { kind: "number", q: ["How many whole numbers satisfy |x − 1| < 4?", "Сколько целых чисел подходит: |x − 1| < 4?", "|x − 1| < 4 ga nechta butun son mos?"], answer: 7, why: ["−3 < x < 5: these are −2, −1, 0, 1, 2, 3, 4.", "−3 < x < 5: это −2, −1, 0, 1, 2, 3, 4.", "−3 < x < 5: bular −2, −1, 0, 1, 2, 3, 4."] },
            { kind: "number", q: ["A taxi costs 8 000 plus 2 000 for each kilometre. How many whole kilometres can you go for 25 000?", "Такси стоит 8 000 плюс 2 000 за каждый километр. Сколько целых километров можно проехать на 25 000?", "Taksi 8 000 va har kilometriga 2 000. 25 000 ga necha butun kilometr yurish mumkin?"], answer: 8, why: ["8 000 + 2 000x ≤ 25 000, x ≤ 8.5.", "8 000 + 2 000x ≤ 25 000, x ≤ 8,5.", "8 000 + 2 000x ≤ 25 000, x ≤ 8,5."] },
          ],
        },
      ],
    },
    {
      title: ["Curves", "Кривые", "Egri chiziqlar"],
      lessons: [
        {
          slug: "brackets",
          title: ["Opening brackets and factoring", "Скобки и множители", "Qavs ochish va ko‘paytuvchilar"],
          goal: ["Go from a product to a sum and back.", "Переходить от произведения к сумме и обратно.", "Ko‘paytmadan yig‘indiga va orqaga o‘tish."],
          blocks: [
            { p: [
              "Each term of the first bracket meets each term of the second:\n(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10\n\nThree formulas save hours:\n(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\n(a − b)(a + b) = a² − b²",
              "Каждое слагаемое первой скобки встречается с каждым из второй:\n(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10\n\nТри формулы экономят часы:\n(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\n(a − b)(a + b) = a² − b²",
              "Birinchi qavsdagi har had ikkinchidagi har had bilan uchrashadi:\n(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10\n\nUch formula soatlarni tejaydi:\n(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\n(a − b)(a + b) = a² − b²",
            ] },
            { p: [
              "Backwards: for x² + 7x + 10 look for two numbers with the sum 7 and the product 10. These are 2 and 5, so it is (x + 2)(x + 5).",
              "Обратно: для x² + 7x + 10 ищем два числа с суммой 7 и произведением 10. Это 2 и 5, значит (x + 2)(x + 5).",
              "Orqaga: x² + 7x + 10 uchun yig‘indisi 7, ko‘paytmasi 10 bo‘lgan ikki son izlaymiz. Bular 2 va 5, demak (x + 2)(x + 5).",
            ] },
            { note: [
              "(a + b)² isn't a² + b². Try with 3 and 4: 49 and 25.",
              "(a + b)² это не a² + b². Проверьте на 3 и 4: 49 и 25.",
              "(a + b)² bu a² + b² emas. 3 va 4 bilan tekshiring: 49 va 25.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["(x − 3)² = ?", "(x − 3)² = ?", "(x − 3)² = ?"], options: ["x² − 6x + 9", "x² − 9", "x² + 9", "x² − 3x + 9"], why: ["a² − 2ab + b² with b = 3.", "a² − 2ab + b², где b = 3.", "a² − 2ab + b², b = 3."] },
            { kind: "number", q: ["Calculate without a column: 51 · 49", "Вычислите без столбика: 51 · 49", "Ustunsiz hisoblang: 51 · 49"], answer: 2499, why: ["(50 + 1)(50 − 1) = 2500 − 1", "(50 + 1)(50 − 1) = 2500 − 1", "(50 + 1)(50 − 1) = 2500 − 1"] },
            { kind: "choice", q: ["Factor x² − x − 12", "Разложите x² − x − 12", "x² − x − 12 ni ko‘paytuvchilarga ajrating"], options: ["(x − 4)(x + 3)", "(x + 4)(x − 3)", "(x − 6)(x + 2)", "(x − 12)(x + 1)"], why: ["−4 + 3 = −1 and −4 · 3 = −12.", "−4 + 3 = −1 и −4 · 3 = −12.", "−4 + 3 = −1 va −4 · 3 = −12."] },
          ],
        },
        {
          slug: "quadratic",
          title: ["Quadratic equations", "Квадратные уравнения", "Kvadrat tenglamalar"],
          goal: ["Solve ax² + bx + c = 0.", "Решить ax² + bx + c = 0.", "ax² + bx + c = 0 ni yechish."],
          blocks: [
            { p: [
              "First everything goes to the left, so that 0 is on the right. Then we count the discriminant:\nD = b² − 4ac\nx = (−b ± √D) / 2a\n\nD > 0: two roots.  D = 0: one.  D < 0: no real roots.",
              "Сначала всё переносим влево, чтобы справа был 0. Потом считаем дискриминант:\nD = b² − 4ac\nx = (−b ± √D) / 2a\n\nD > 0: два корня.  D = 0: один.  D < 0: действительных корней нет.",
              "Avval hammasini chapga o‘tkazamiz, o‘ngda 0 qolsin. Keyin diskriminantni topamiz:\nD = b² − 4ac\nx = (−b ± √D) / 2a\n\nD > 0: ikki ildiz.  D = 0: bitta.  D < 0: haqiqiy ildiz yo‘q.",
            ] },
            { p: [
              "Example: 2x² − 5x − 3 = 0\nD = 25 + 24 = 49,  √D = 7\nx = (5 + 7)/4 = 3  or  x = (5 − 7)/4 = −1/2\n\nIf a = 1, try the quick way (Vieta): the sum of the roots is −b, the product is c.",
              "Пример: 2x² − 5x − 3 = 0\nD = 25 + 24 = 49,  √D = 7\nx = (5 + 7)/4 = 3  или  x = (5 − 7)/4 = −1/2\n\nЕсли a = 1, попробуйте быстрый способ (Виет): сумма корней −b, произведение c.",
              "Misol: 2x² − 5x − 3 = 0\nD = 25 + 24 = 49,  √D = 7\nx = (5 + 7)/4 = 3  yoki  x = (5 − 7)/4 = −1/2\n\na = 1 bo‘lsa, tez usul (Viyet): ildizlar yig‘indisi −b, ko‘paytmasi c.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["x² − 9x + 20 = 0. Write the larger root.", "x² − 9x + 20 = 0. Напишите больший корень.", "x² − 9x + 20 = 0. Katta ildizni yozing."], answer: 5, why: ["4 + 5 = 9, 4 · 5 = 20.", "4 + 5 = 9, 4 · 5 = 20.", "4 + 5 = 9, 4 · 5 = 20."] },
            { kind: "number", q: ["How many real roots has x² + 2x + 5 = 0?", "Сколько действительных корней у x² + 2x + 5 = 0?", "x² + 2x + 5 = 0 ning nechta haqiqiy ildizi bor?"], answer: 0, why: ["D = 4 − 20 = −16, less than zero.", "D = 4 − 20 = −16, меньше нуля.", "D = 4 − 20 = −16, noldan kichik."] },
            { kind: "number", q: ["A garden is 3 m longer than it is wide, and its area is 40 m². How wide is it?", "Огород на 3 м длиннее своей ширины, его площадь 40 м². Какая у него ширина?", "Tomorqa eni bo‘yidan 3 m qisqa, yuzasi 40 m². Eni qancha?"], answer: 5, why: ["x(x + 3) = 40, x² + 3x − 40 = 0, the roots are 5 and −8. A width can't be negative.", "x(x + 3) = 40, x² + 3x − 40 = 0, корни 5 и −8. Ширина не бывает отрицательной.", "x(x + 3) = 40, x² + 3x − 40 = 0, ildizlar 5 va −8. Eni manfiy bo‘lmaydi."] },
          ],
        },
        {
          slug: "parabola",
          title: ["The parabola", "Парабола", "Parabola"],
          goal: ["Read a quadratic function from its picture.", "Читать квадратичную функцию по рисунку.", "Kvadrat funksiyani rasmdan o‘qish."],
          blocks: [
            { p: [
              "Move a, b and c. Find a position in which the curve doesn't touch the x-axis at all.",
              "Подвигайте a, b и c. Найдите положение, где кривая совсем не касается оси x.",
              "a, b va c ni suring. Egri chiziq x o‘qiga umuman tegmaydigan holatni toping.",
            ] },
            { widget: "parabola" },
            { p: [
              "a > 0: the branches go up, a < 0: down. The greater |a|, the narrower the curve.\nc is where it crosses the y-axis.\nThe vertex stands at x₀ = −b / 2a. This is the lowest or the highest point.\nWhere the curve meets the x-axis, there are the roots.",
              "a > 0: ветви вверх, a < 0: вниз. Чем больше |a|, тем уже кривая.\nc это место, где она пересекает ось y.\nВершина стоит в x₀ = −b / 2a. Это самая низкая или самая высокая точка.\nТам, где кривая встречает ось x, находятся корни.",
              "a > 0: shoxlar yuqoriga, a < 0: pastga. |a| qancha katta bo‘lsa, egri chiziq shuncha tor.\nc y o‘qini kesadigan joy.\nUchi x₀ = −b / 2a da turadi. Bu eng past yoki eng baland nuqta.\nEgri chiziq x o‘qi bilan uchrashgan joyda ildizlar turadi.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["y = x² − 6x + 5. What is x of the vertex?", "y = x² − 6x + 5. Чему равен x вершины?", "y = x² − 6x + 5. Uchining x i nechaga teng?"], answer: 3, why: ["−(−6) / 2 = 3", "−(−6) / 2 = 3", "−(−6) / 2 = 3"] },
            { kind: "number", q: ["What is the smallest value of y = x² − 6x + 5?", "Какое наименьшее значение у y = x² − 6x + 5?", "y = x² − 6x + 5 ning eng kichik qiymati qancha?"], answer: -4, why: ["Put in x = 3: 9 − 18 + 5 = −4.", "Подставим x = 3: 9 − 18 + 5 = −4.", "x = 3 ni qo‘yamiz: 9 − 18 + 5 = −4."] },
            { kind: "number", q: ["A ball flies along h = 20t − 5t². At what second is it highest?", "Мяч летит по закону h = 20t − 5t². На какой секунде он выше всего?", "To‘p h = 20t − 5t² bo‘yicha uchadi. Nechanchi soniyada eng baland bo‘ladi?"], answer: 2, why: ["t = −20 / (2 · (−5)) = 2, and the height there is 20 m.", "t = −20 / (2 · (−5)) = 2, высота там 20 м.", "t = −20 / (2 · (−5)) = 2, balandlik 20 m."] },
          ],
        },
        {
          slug: "exponential-log",
          title: ["Growth and logarithms", "Рост и логарифмы", "O‘sish va logarifmlar"],
          goal: ["Understand what doubles and how long it takes.", "Понять, что удваивается и сколько на это нужно.", "Nima ikkilanishini va qancha vaqt ketishini tushunish."],
          blocks: [
            { p: [
              "If something grows by the same number of times in equal periods, it is an exponential: y = a · bˣ. Bacteria that double each hour: 100, 200, 400, 800 … After 10 hours there are 100 · 2¹⁰ = 102 400.",
              "Если что-то растёт в одно и то же число раз за равные промежутки, это экспонента: y = a · bˣ. Бактерии, которые удваиваются каждый час: 100, 200, 400, 800 … Через 10 часов их 100 · 2¹⁰ = 102 400.",
              "Biror narsa teng vaqtda bir xil marta o‘ssa, bu eksponenta: y = a · bˣ. Har soatda ikkilanadigan bakteriyalar: 100, 200, 400, 800 … 10 soatdan keyin 100 · 2¹⁰ = 102 400.",
            ] },
            { p: [
              "A logarithm asks the reverse question: to what power must the base be raised?\nlog₂ 8 = 3, because 2³ = 8.   log₁₀ 1000 = 3.\n\nRules:\nlog(ab) = log a + log b\nlog(a/b) = log a − log b\nlog(aⁿ) = n · log a",
              "Логарифм задаёт обратный вопрос: в какую степень возвести основание?\nlog₂ 8 = 3, потому что 2³ = 8.   log₁₀ 1000 = 3.\n\nПравила:\nlog(ab) = log a + log b\nlog(a/b) = log a − log b\nlog(aⁿ) = n · log a",
              "Logarifm teskari savol beradi: asosni qaysi darajaga ko‘tarish kerak?\nlog₂ 8 = 3, chunki 2³ = 8.   log₁₀ 1000 = 3.\n\nQoidalar:\nlog(ab) = log a + log b\nlog(a/b) = log a − log b\nlog(aⁿ) = n · log a",
            ] },
          ],
          checks: [
            { kind: "number", q: ["log₃ 81 = ?", "log₃ 81 = ?", "log₃ 81 = ?"], answer: 4, why: ["3⁴ = 81", "3⁴ = 81", "3⁴ = 81"] },
            { kind: "number", q: ["log₆ 4 + log₆ 9 = ?", "log₆ 4 + log₆ 9 = ?", "log₆ 4 + log₆ 9 = ?"], answer: 2, why: ["log₆ 36 = 2", "log₆ 36 = 2", "log₆ 36 = 2"] },
            { kind: "number", q: ["Solve: 2ˣ⁺¹ = 32", "Решите: 2ˣ⁺¹ = 32", "Yeching: 2ˣ⁺¹ = 32"], answer: 4, why: ["32 = 2⁵, so x + 1 = 5.", "32 = 2⁵, значит x + 1 = 5.", "32 = 2⁵, demak x + 1 = 5."] },
          ],
        },
      ],
    },
    {
      title: ["Geometry", "Геометрия", "Geometriya"],
      lessons: [
        {
          slug: "triangles",
          title: ["Triangles and Pythagoras", "Треугольники и Пифагор", "Uchburchak va Pifagor"],
          goal: ["Find an unknown side or angle.", "Найти неизвестную сторону или угол.", "Noma’lum tomon yoki burchakni topish."],
          blocks: [
            { p: [
              "The angles of any triangle add up to 180°. The area is half of base times height: S = ½ · a · h.\n\nIn a right triangle with short sides a, b and the longest side c:\na² + b² = c²",
              "Сумма углов любого треугольника 180°. Площадь это половина основания на высоту: S = ½ · a · h.\n\nВ прямоугольном треугольнике с катетами a, b и гипотенузой c:\na² + b² = c²",
              "Har uchburchak burchaklari yig‘indisi 180°. Yuzasi asos va balandlik ko‘paytmasining yarmi: S = ½ · a · h.\n\nKatetlari a, b, gipotenuzasi c bo‘lgan to‘g‘ri burchakli uchburchakda:\na² + b² = c²",
            ] },
            { p: [
              "Learn the ready triples: 3-4-5, 5-12-13, 8-15-17 and everything that is a multiple: 6-8-10, 9-12-15.\n\nSimilar triangles have the same angles, and their sides are proportional. If the sides are 3 times as long, the area is 9 times as large.",
              "Запомните готовые тройки: 3-4-5, 5-12-13, 8-15-17 и всё, что им кратно: 6-8-10, 9-12-15.\n\nУ подобных треугольников одинаковые углы, а стороны пропорциональны. Если стороны в 3 раза длиннее, площадь в 9 раз больше.",
              "Tayyor uchliklarni yodlang: 3-4-5, 5-12-13, 8-15-17 va ularning karralilari: 6-8-10, 9-12-15.\n\nO‘xshash uchburchaklarda burchaklar bir xil, tomonlar proporsional. Tomonlar 3 marta uzun bo‘lsa, yuza 9 marta katta.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["The short sides are 9 and 12. What is the longest side?", "Катеты 9 и 12. Чему равна гипотенуза?", "Katetlar 9 va 12. Gipotenuza qancha?"], answer: 15, why: ["81 + 144 = 225, √225 = 15.", "81 + 144 = 225, √225 = 15.", "81 + 144 = 225, √225 = 15."] },
            { kind: "number", q: ["A ladder 13 m long stands 5 m from the wall. How high does it reach?", "Лестница длиной 13 м стоит в 5 м от стены. До какой высоты она достаёт?", "13 m li narvon devordan 5 m da turibdi. Qancha balandlikka yetadi?"], answer: 12, why: ["169 − 25 = 144, √144 = 12.", "169 − 25 = 144, √144 = 12.", "169 − 25 = 144, √144 = 12."] },
            { kind: "number", q: ["Two angles of a triangle are 47° and 68°. What is the third?", "Два угла треугольника 47° и 68°. Чему равен третий?", "Uchburchakning ikki burchagi 47° va 68°. Uchinchisi necha gradus?"], answer: 65, why: ["180 − 47 − 68 = 65", "180 − 47 − 68 = 65", "180 − 47 − 68 = 65"] },
          ],
        },
        {
          slug: "circle-area",
          title: ["Circles and areas", "Круги и площади", "Doira va yuzalar"],
          goal: ["Measure round and flat shapes, and boxes.", "Измерять круглое, плоское и объёмное.", "Yumaloq, yassi va hajmli shakllarni o‘lchash."],
          blocks: [
            { p: [
              "Circle with radius r:\nlength C = 2πr,  area S = πr²\n\nA part of a circle is counted by its angle. A sector of 90° is 90/360 = 1/4 of the circle.",
              "Круг радиуса r:\nдлина окружности C = 2πr,  площадь S = πr²\n\nЧасть круга считают по углу. Сектор 90° это 90/360 = 1/4 круга.",
              "Radiusi r bo‘lgan doira:\naylana uzunligi C = 2πr,  yuza S = πr²\n\nDoira qismi burchagi bo‘yicha topiladi. 90° li sektor 90/360 = 1/4 doira.",
            ] },
            { p: [
              "Flat: rectangle a · b, trapezium (a + b)/2 · h.\nSolid: box a · b · c, cylinder πr²h, cone ⅓πr²h, ball 4/3 · πr³.\n\nIf you double the radius of a pizza, you get four times as much pizza.",
              "Плоские: прямоугольник a · b, трапеция (a + b)/2 · h.\nОбъёмные: коробка a · b · c, цилиндр πr²h, конус ⅓πr²h, шар 4/3 · πr³.\n\nУдвойте радиус пиццы, и пиццы станет вчетверо больше.",
              "Yassi: to‘g‘ri to‘rtburchak a · b, trapetsiya (a + b)/2 · h.\nHajmli: quti a · b · c, silindr πr²h, konus ⅓πr²h, shar 4/3 · πr³.\n\nPitsa radiusini ikki barobar oshirsangiz, pitsa to‘rt barobar ko‘payadi.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["The radius is 6. The area is ?π. Write the number before π.", "Радиус 6. Площадь равна ?π. Напишите число перед π.", "Radius 6. Yuza ?π. π oldidagi sonni yozing."], answer: 36, why: ["6² = 36", "6² = 36", "6² = 36"] },
            { kind: "number", q: ["A pool is 10 m by 4 m, and 2 m deep. How many cubic metres of water does it hold?", "Бассейн 10 м на 4 м, глубина 2 м. Сколько кубометров воды в него войдёт?", "Hovuz 10 m ga 4 m, chuqurligi 2 m. Necha kub metr suv sig‘adi?"], answer: 80, why: ["10 · 4 · 2 = 80", "10 · 4 · 2 = 80", "10 · 4 · 2 = 80"] },
            { kind: "choice", q: ["Which is more pizza: one of 40 cm across or two of 28 cm?", "Где пиццы больше: одна диаметром 40 см или две по 28 см?", "Qayerda pitsa ko‘proq: bitta 40 sm li yoki ikkita 28 sm li?"], options: [["one of 40 cm, but only slightly", "одна 40 см, но совсем чуть-чуть", "bitta 40 sm li, sal ko‘proq"], ["two of 28 cm, much more", "две по 28 см, намного", "ikkita 28 sm li, ancha ko‘p"], ["exactly the same", "ровно поровну", "aynan teng"], ["it can't be counted", "посчитать нельзя", "hisoblab bo‘lmaydi"]], why: ["20²π = 400π, and 2 · 14²π = 392π.", "20²π = 400π, а 2 · 14²π = 392π.", "20²π = 400π, 2 · 14²π = 392π."] },
          ],
        },
        {
          slug: "trigonometry",
          title: ["Sine and cosine", "Синус и косинус", "Sinus va kosinus"],
          goal: ["Connect angles with sides.", "Связать углы со сторонами.", "Burchak va tomonlarni bog‘lash."],
          blocks: [
            { p: [
              "In a right triangle, looking from the angle α:\nsin α = opposite / longest\ncos α = adjacent / longest\ntan α = opposite / adjacent",
              "В прямоугольном треугольнике, если смотреть из угла α:\nsin α = противолежащий катет / гипотенуза\ncos α = прилежащий катет / гипотенуза\ntg α = противолежащий / прилежащий",
              "To‘g‘ri burchakli uchburchakda α burchakdan qaraganda:\nsin α = qarshi katet / gipotenuza\ncos α = yopishgan katet / gipotenuza\ntg α = qarshi / yopishgan",
            ] },
            { widget: "circle" },
            { p: [
              "On a circle with radius 1, cos is how far right the point is, and sin is how high. So sin² α + cos² α = 1: it's Pythagoras again.\n\nKnow by heart:\n30°: sin 1/2, cos √3/2\n45°: sin √2/2, cos √2/2\n60°: sin √3/2, cos 1/2",
              "На окружности радиуса 1 cos показывает, насколько точка правее, а sin, насколько выше. Поэтому sin² α + cos² α = 1: это снова Пифагор.\n\nНаизусть:\n30°: sin 1/2, cos √3/2\n45°: sin √2/2, cos √2/2\n60°: sin √3/2, cos 1/2",
              "Radiusi 1 bo‘lgan aylanada cos nuqta qancha o‘ngda, sin qancha balandda ekanini ko‘rsatadi. Shuning uchun sin² α + cos² α = 1: bu yana Pifagor.\n\nYoddan biling:\n30°: sin 1/2, cos √3/2\n45°: sin √2/2, cos √2/2\n60°: sin √3/2, cos 1/2",
            ] },
          ],
          checks: [
            { kind: "number", q: ["The sides of a right triangle are 3, 4, 5. What is the sine of the angle opposite the side 3?", "Стороны прямоугольного треугольника 3, 4, 5. Чему равен синус угла напротив стороны 3?", "To‘g‘ri burchakli uchburchak tomonlari 3, 4, 5. 3 ga qarshi burchak sinusi nechaga teng?"], answer: 0.6, why: ["3/5 = 0.6", "3/5 = 0,6", "3/5 = 0,6"] },
            { kind: "number", q: ["A slope rises at 30° and is 50 m long. How high is it?", "Подъём идёт под углом 30°, его длина 50 м. Какая у него высота?", "Qiyalik 30° burchakda, uzunligi 50 m. Balandligi qancha?"], answer: 25, why: ["50 · sin 30° = 50 · 1/2 = 25", "50 · sin 30° = 50 · 1/2 = 25", "50 · sin 30° = 50 · 1/2 = 25"] },
            { kind: "number", q: ["sin α = 0.8, and α is acute. cos α = ?", "sin α = 0,8, угол α острый. cos α = ?", "sin α = 0,8, α o‘tkir burchak. cos α = ?"], answer: 0.6, why: ["1 − 0.64 = 0.36, √0.36 = 0.6.", "1 − 0,64 = 0,36, √0,36 = 0,6.", "1 − 0,64 = 0,36, √0,36 = 0,6."] },
          ],
        },
        {
          slug: "coordinates",
          title: ["Points on a plane", "Точки на плоскости", "Tekislikdagi nuqtalar"],
          goal: ["Do geometry with numbers.", "Делать геометрию числами.", "Geometriyani sonlar bilan bajarish."],
          blocks: [
            { p: [
              "The distance between two points is Pythagoras once more:\nd = √((x₂ − x₁)² + (y₂ − y₁)²)\n\nThe middle of a segment is the average: ((x₁ + x₂)/2 ; (y₁ + y₂)/2).",
              "Расстояние между точками это снова Пифагор:\nd = √((x₂ − x₁)² + (y₂ − y₁)²)\n\nСередина отрезка это среднее: ((x₁ + x₂)/2 ; (y₁ + y₂)/2).",
              "Ikki nuqta orasidagi masofa yana Pifagor:\nd = √((x₂ − x₁)² + (y₂ − y₁)²)\n\nKesma o‘rtasi o‘rtacha qiymat: ((x₁ + x₂)/2 ; (y₁ + y₂)/2).",
            ] },
            { p: [
              "A circle with the centre (a; b) and radius r:\n(x − a)² + (y − b)² = r²\n\nIn (x − 2)² + (y + 1)² = 25 the centre is (2; −1), and the radius is 5. Mind the signs: they are opposite to those in the brackets.",
              "Окружность с центром (a; b) и радиусом r:\n(x − a)² + (y − b)² = r²\n\nВ (x − 2)² + (y + 1)² = 25 центр (2; −1), а радиус 5. Следите за знаками: они противоположны знакам в скобках.",
              "Markazi (a; b), radiusi r bo‘lgan aylana:\n(x − a)² + (y − b)² = r²\n\n(x − 2)² + (y + 1)² = 25 da markaz (2; −1), radius 5. Ishoraga e’tibor bering: qavsdagisiga teskari.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["Find the distance between (1; 2) and (7; 10).", "Найдите расстояние между (1; 2) и (7; 10).", "(1; 2) va (7; 10) orasidagi masofani toping."], answer: 10, why: ["6 and 8 give 10: √(36 + 64).", "6 и 8 дают 10: √(36 + 64).", "6 va 8 dan 10 chiqadi: √(36 + 64)."] },
            { kind: "number", q: ["The middle of a segment is (4; 3), and one end is (1; 1). Find x of the other end.", "Середина отрезка (4; 3), один конец (1; 1). Найдите x другого конца.", "Kesma o‘rtasi (4; 3), bir uchi (1; 1). Ikkinchi uchining x ini toping."], answer: 7, why: ["(1 + x)/2 = 4, x = 7.", "(1 + x)/2 = 4, x = 7.", "(1 + x)/2 = 4, x = 7."] },
            { kind: "number", q: ["What is the radius of the circle x² + (y − 3)² = 49?", "Чему равен радиус окружности x² + (y − 3)² = 49?", "x² + (y − 3)² = 49 aylananing radiusi qancha?"], answer: 7, why: ["r² = 49", "r² = 49", "r² = 49"] },
          ],
        },
      ],
    },
    {
      title: ["Data and problems", "Данные и задачи", "Ma’lumot va masalalar"],
      lessons: [
        {
          slug: "statistics",
          title: ["Mean, median, spread", "Среднее, медиана, разброс", "O‘rtacha, mediana, tarqoqlik"],
          goal: ["Describe many numbers with a few.", "Описать много чисел несколькими.", "Ko‘p sonni bir nechtasi bilan tasvirlash."],
          blocks: [
            { p: [
              "The mean: add everything and divide by the number of values.\nThe median: put the numbers in order and take the middle one (if there are two, their average).\nThe mode: the value that occurs most often.\nThe range: the largest minus the smallest.",
              "Среднее: сложить всё и разделить на количество.\nМедиана: расставить числа по порядку и взять среднее по месту (если их два, их среднее).\nМода: значение, которое встречается чаще всего.\nРазмах: наибольшее минус наименьшее.",
              "O‘rtacha: hammasini qo‘shib, soniga bo‘lish.\nMediana: sonlarni tartiblab, o‘rtadagisini olish (ikkita bo‘lsa, ularning o‘rtachasi).\nModa: eng ko‘p uchraydigan qiymat.\nKenglik: eng kattasi minus eng kichigi.",
            ] },
            { p: [
              "Five people earn 3, 3, 4, 5 and 85 million. The mean is 20 million, the median 4. Which describes the group better? One huge number pulls the mean up, but doesn't move the median.",
              "Пять человек зарабатывают 3, 3, 4, 5 и 85 миллионов. Среднее 20 миллионов, медиана 4. Что лучше описывает группу? Одно огромное число тянет среднее вверх, а медиану не сдвигает.",
              "Besh kishi 3, 3, 4, 5 va 85 million topadi. O‘rtacha 20 million, mediana 4. Guruhni qaysi biri yaxshiroq tasvirlaydi? Bitta ulkan son o‘rtachani ko‘taradi, medianani esa siljitmaydi.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["Find the median: 7, 2, 9, 4, 11, 5", "Найдите медиану: 7, 2, 9, 4, 11, 5", "Medianani toping: 7, 2, 9, 4, 11, 5"], answer: 6, why: ["In order: 2, 4, 5, 7, 9, 11. (5 + 7)/2 = 6.", "По порядку: 2, 4, 5, 7, 9, 11. (5 + 7)/2 = 6.", "Tartib bilan: 2, 4, 5, 7, 9, 11. (5 + 7)/2 = 6."] },
            { kind: "number", q: ["The average of four tests is 80. What must the fifth be for the average to become 82?", "Среднее за четыре теста 80. Сколько нужно получить за пятый, чтобы среднее стало 82?", "To‘rt test o‘rtachasi 80. O‘rtacha 82 bo‘lishi uchun beshinchisi necha ball bo‘lishi kerak?"], answer: 90, why: ["82 · 5 − 80 · 4 = 410 − 320 = 90", "82 · 5 − 80 · 4 = 410 − 320 = 90", "82 · 5 − 80 · 4 = 410 − 320 = 90"] },
            { kind: "choice", q: ["The largest number in a list is made ten times larger. What certainly doesn't change (the list has 9 different numbers)?", "Самое большое число в списке из 9 разных чисел увеличили в десять раз. Что точно не изменится?", "9 ta har xil sondan iborat ro‘yxatda eng katta son o‘n marta oshirildi. Aniq nima o‘zgarmaydi?"], options: [["the median", "медиана", "mediana"], ["the mean", "среднее", "o‘rtacha"], ["the range", "размах", "kenglik"], ["the sum", "сумма", "yig‘indi"]], why: ["The one in the middle stays where it was.", "Число в середине осталось на месте.", "O‘rtadagi son joyida qoladi."] },
          ],
        },
        {
          slug: "probability",
          title: ["Probability", "Вероятность", "Ehtimol"],
          goal: ["Measure chance.", "Измерить случайность.", "Tasodifni o‘lchash."],
          blocks: [
            { p: [
              "Probability = the outcomes that suit us / all equally possible outcomes. It lies between 0 (impossible) and 1 (certain).\nAn even number on a dice: 3/6 = 1/2.",
              "Вероятность = подходящие исходы / все равновозможные исходы. Она лежит между 0 (невозможно) и 1 (наверняка).\nЧётное число на кубике: 3/6 = 1/2.",
              "Ehtimol = mos natijalar / barcha teng imkonli natijalar. U 0 (mumkin emas) va 1 (aniq) orasida.\nKubikda juft son: 3/6 = 1/2.",
            ] },
            { p: [
              "\"And\" with independent events: multiply. Two sixes in a row: 1/6 · 1/6 = 1/36.\n\"Or\" when both can't happen together: add. 5 or 6: 1/6 + 1/6 = 1/3.\n\"At least one\" is easier through the opposite: at least one head in three throws = 1 − (1/2)³ = 7/8.",
              "«И» для независимых событий: умножаем. Две шестёрки подряд: 1/6 · 1/6 = 1/36.\n«Или», если вместе они невозможны: складываем. 5 или 6: 1/6 + 1/6 = 1/3.\n«Хотя бы один» легче через обратное: хотя бы один орёл за три броска = 1 − (1/2)³ = 7/8.",
              "Mustaqil hodisalarda «va»: ko‘paytiramiz. Ketma-ket ikki olti: 1/6 · 1/6 = 1/36.\nBirga bo‘la olmaydigan «yoki»: qo‘shamiz. 5 yoki 6: 1/6 + 1/6 = 1/3.\n«Kamida bitta» teskarisi orqali oson: uch tashlashda kamida bitta gerb = 1 − (1/2)³ = 7/8.",
            ] },
            { note: [
              "A coin has no memory. After five heads in a row the chance of a head is again 1/2. This is also why nobody wins against a casino in the long run.",
              "У монеты нет памяти. После пяти орлов подряд вероятность орла снова 1/2. Поэтому и казино в долгой игре обыграть нельзя.",
              "Tanganing xotirasi yo‘q. Ketma-ket besh gerbdan keyin ham gerb ehtimoli 1/2. Uzoq o‘yinda kazinoni yutib bo‘lmasligi ham shundan.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["In a bag there are 3 red, 5 blue and 2 green balls. What is the probability of a blue one?", "В мешке 3 красных, 5 синих и 2 зелёных шара. Какова вероятность вынуть синий?", "Qopda 3 qizil, 5 ko‘k, 2 yashil shar bor. Ko‘k chiqish ehtimoli qancha?"], answer: 0.5, why: ["5 out of 10", "5 из 10", "10 tadan 5 tasi"] },
            { kind: "number", q: ["A coin is thrown twice. What is the probability of two heads?", "Монету бросают дважды. Какова вероятность двух орлов?", "Tanga ikki marta tashlanadi. Ikki gerb ehtimoli qancha?"], answer: 0.25, why: ["1/2 · 1/2 = 1/4", "1/2 · 1/2 = 1/4", "1/2 · 1/2 = 1/4"] },
            { kind: "number", q: ["It rains with probability 0.3 on each of two days, independently. What is the probability that it rains on at least one of them?", "В каждый из двух дней дождь идёт с вероятностью 0,3, независимо. Какова вероятность, что дождь будет хотя бы в один день?", "Ikki kunning har birida mustaqil ravishda 0,3 ehtimol bilan yomg‘ir yog‘adi. Kamida bir kuni yog‘ish ehtimoli qancha?"], answer: 0.51, why: ["1 − 0.7 · 0.7 = 1 − 0.49 = 0.51", "1 − 0,7 · 0,7 = 1 − 0,49 = 0,51", "1 − 0,7 · 0,7 = 1 − 0,49 = 0,51"] },
          ],
        },
        {
          slug: "counting",
          title: ["How many ways?", "Сколько способов?", "Nechta usul?"],
          goal: ["Count without listing.", "Считать, не перечисляя.", "Sanamasdan hisoblash."],
          blocks: [
            { p: [
              "The rule of the product: 4 shirts and 3 pairs of trousers make 4 · 3 = 12 outfits.\n\nPut n things in a row: n! = 1 · 2 · … · n. Five books on a shelf: 5! = 120 ways.",
              "Правило произведения: 4 рубашки и 3 брюк дают 4 · 3 = 12 нарядов.\n\nРасставить n вещей в ряд: n! = 1 · 2 · … · n. Пять книг на полке: 5! = 120 способов.",
              "Ko‘paytma qoidasi: 4 ko‘ylak va 3 shim 4 · 3 = 12 kiyim beradi.\n\nn narsani qatorga qo‘yish: n! = 1 · 2 · … · n. Javonda besh kitob: 5! = 120 usul.",
            ] },
            { p: [
              "Choosing k out of n:\n• if the order matters (captain and deputy): n · (n − 1) · …, k factors;\n• if it doesn't (two people on duty): divide by k!.\n\nTwo on duty out of 10: 10 · 9 / 2 = 45. A captain and a deputy: 10 · 9 = 90.",
              "Выбрать k из n:\n• порядок важен (капитан и заместитель): n · (n − 1) · …, всего k множителей;\n• порядок не важен (двое дежурных): разделить на k!.\n\nДвое дежурных из 10: 10 · 9 / 2 = 45. Капитан и заместитель: 10 · 9 = 90.",
              "n dan k ni tanlash:\n• tartib muhim (sardor va o‘rinbosar): n · (n − 1) · …, k ta ko‘paytuvchi;\n• tartib muhim emas (ikki navbatchi): k! ga bo‘linadi.\n\n10 dan ikki navbatchi: 10 · 9 / 2 = 45. Sardor va o‘rinbosar: 10 · 9 = 90.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["How many three-digit codes can be made of the digits 0–9 if they may repeat?", "Сколько трёхзначных кодов можно составить из цифр 0–9, если цифры могут повторяться?", "0–9 raqamlaridan takrorlash mumkin bo‘lsa, nechta uch xonali kod tuziladi?"], answer: 1000, why: ["10 · 10 · 10, from 000 to 999", "10 · 10 · 10, от 000 до 999", "10 · 10 · 10, 000 dan 999 gacha"] },
            { kind: "number", q: ["8 friends all shake hands with one another. How many handshakes?", "8 друзей пожали друг другу руки. Сколько было рукопожатий?", "8 do‘st bir-biri bilan qo‘l siqishdi. Nechta qo‘l siqish bo‘ldi?"], answer: 28, why: ["8 · 7 / 2 = 28", "8 · 7 / 2 = 28", "8 · 7 / 2 = 28"] },
            { kind: "number", q: ["In how many ways can 4 people sit on one bench?", "Сколькими способами 4 человека могут сесть на одну скамейку?", "4 kishi bitta o‘rindiqqa necha usulda o‘tirishi mumkin?"], answer: 24, why: ["4! = 24", "4! = 24", "4! = 24"] },
          ],
        },
        {
          slug: "word-problems",
          title: ["Speed, work, mixtures", "Скорость, работа, смеси", "Tezlik, ish, aralashma"],
          goal: ["Turn a story into an equation.", "Превратить рассказ в уравнение.", "Hikoyani tenglamaga aylantirish."],
          blocks: [
            { p: [
              "Four steps: 1. What is asked? Call it x. 2. Write everything else through x. 3. Find what is equal to what. 4. Check whether the answer makes sense.\n\nSpeed: distance = speed · time. Towards each other speeds are added, after each other subtracted.",
              "Четыре шага: 1. Что спрашивают? Назовём x. 2. Выразим остальное через x. 3. Найдём, что чему равно. 4. Проверим, разумен ли ответ.\n\nДвижение: путь = скорость · время. Навстречу скорости складывают, вдогонку вычитают.",
              "To‘rt qadam: 1. Nima so‘ralgan? x deymiz. 2. Qolganini x orqali yozamiz. 3. Nima nimaga tengligini topamiz. 4. Javob mantiqiymi, tekshiramiz.\n\nHarakat: masofa = tezlik · vaqt. Bir-biriga qarab tezliklar qo‘shiladi, quvib yetishda ayiriladi.",
            ] },
            { p: [
              "Work: the whole job is 1. If one tap fills a pool in 6 hours, it fills 1/6 in an hour. With a second one (3 hours): 1/6 + 1/3 = 1/2 in an hour, that is, 2 hours together.\n\nMixtures: count the pure substance. In 200 g of a 10% solution there are 20 g of salt. Add 200 g of water: 20/400 = 5%.",
              "Работа: вся работа это 1. Если кран наполняет бассейн за 6 часов, за час он наполнит 1/6. Со вторым (3 часа): 1/6 + 1/3 = 1/2 в час, то есть вместе 2 часа.\n\nСмеси: считайте чистое вещество. В 200 г 10%-го раствора 20 г соли. Долили 200 г воды: 20/400 = 5%.",
              "Ish: butun ish 1. Jo‘mrak hovuzni 6 soatda to‘ldirsa, bir soatda 1/6 ini. Ikkinchisi bilan (3 soat): soatiga 1/6 + 1/3 = 1/2, ya’ni birga 2 soat.\n\nAralashma: sof moddani hisoblang. 200 g 10% li eritmada 20 g tuz bor. 200 g suv qo‘shilsa: 20/400 = 5%.",
            ] },
          ],
          checks: [
            { kind: "number", q: ["Two trains leave towards each other from cities 420 km apart, at 80 and 60 km/h. In how many hours will they meet?", "Из городов на расстоянии 420 км навстречу выехали поезда со скоростью 80 и 60 км/ч. Через сколько часов они встретятся?", "Oralig‘i 420 km shaharlardan 80 va 60 km/soat tezlikda ikki poyezd bir-biriga qarab chiqdi. Necha soatda uchrashadi?"], answer: 3, why: ["420 : (80 + 60) = 3", "420 : (80 + 60) = 3", "420 : (80 + 60) = 3"] },
            { kind: "number", q: ["Ali paints a fence in 4 hours, Bek in 12. How many hours do they need together?", "Али красит забор за 4 часа, Бек за 12. За сколько часов они покрасят вместе?", "Ali devorni 4 soatda, Bek 12 soatda bo‘yaydi. Birga necha soatda bo‘yashadi?"], answer: 3, why: ["1/4 + 1/12 = 4/12 = 1/3 of the fence in an hour.", "1/4 + 1/12 = 4/12 = 1/3 забора в час.", "1/4 + 1/12 = 4/12 = soatiga devorning 1/3 qismi."] },
            { kind: "number", q: ["How many grams of water must be added to 300 g of a 20% syrup to make it 15%?", "Сколько граммов воды добавить к 300 г 20%-го сиропа, чтобы он стал 15%-м?", "300 g 20% li sharbat 15% li bo‘lishi uchun necha gramm suv qo‘shish kerak?"], answer: 100, why: ["Sugar: 60 g. 60 : 0.15 = 400 g in all, so 100 g of water.", "Сахара 60 г. 60 : 0,15 = 400 г всего, значит воды 100 г.", "Shakar 60 g. 60 : 0,15 = jami 400 g, demak 100 g suv."] },
          ],
        },
      ],
    },
  ],
};
