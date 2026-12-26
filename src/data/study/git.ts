import type { Course } from "./types";

/** A repository with two commits, for the lessons after the third. */
const CAFE = ["git init", 'echo "Tea 5000" > menu.txt', "git add .", 'git commit -m "Add tea"', 'echo "Coffee 12000" >> menu.txt', "git add .", 'git commit -m "Add coffee"'] as const;

export const GIT: Course = {
  slug: "git",
  language: "shell",
  title: ["Git and GitHub", "Git и GitHub", "Git va GitHub"],
  description: [
    "Never lose your work and write programs together with others. You practise in a real-looking terminal.",
    "Не терять свою работу и писать программы вместе с другими. Практика в учебном терминале.",
    "Ishingizni yo‘qotmaslik va boshqalar bilan birga dastur yozish. Mashq o‘quv terminalida.",
  ],
  units: [
    {
      title: ["Alone", "В одиночку", "Yolg‘iz"],
      lessons: [
        {
          slug: "first-commit",
          title: ["The first save", "Первое сохранение", "Birinchi saqlash"],
          goal: ["Make a repository and a commit.", "Создать репозиторий и коммит.", "Repozitoriy va kommit yaratish."],
          blocks: [
            { p: [
              "essay.doc, essay_new.doc, essay_FINAL.doc, essay_FINAL2.doc. Do you know this? Git saves versions in a better way: you have one file and a whole history of it.\nProgrammers talk to git in a terminal: they type a command and press Enter.",
              "реферат.doc, реферат_новый.doc, реферат_ФИНАЛ.doc, реферат_ФИНАЛ2.doc. Знакомо? Git хранит версии умнее: файл один, а история у него полная.\nПрограммисты говорят с git через терминал: печатают команду и нажимают Enter.",
              "referat.doc, referat_yangi.doc, referat_YAKUNIY.doc, referat_YAKUNIY2.doc. Tanishmi? Git versiyalarni aqlliroq saqlaydi: fayl bitta, tarixi esa to‘liq.\nDasturchilar git bilan terminalda gaplashadi: buyruq yozib, Enter bosadi.",
            ] },
            { p: [
              "A save has two steps, like sending a parcel:\n1. `git add` puts files into the box;\n2. `git commit -m \"…\"` closes the box and writes on it what is inside.\n\nThe folder must first become a repository: `git init`, once in its life.",
              "Сохранение состоит из двух шагов, как посылка:\n1. `git add` кладёт файлы в коробку;\n2. `git commit -m \"…\"` закрывает коробку и подписывает, что внутри.\n\nСначала папка должна стать репозиторием: `git init`, один раз в жизни.",
              "Saqlash posilka kabi ikki qadam:\n1. `git add` fayllarni qutiga soladi;\n2. `git commit -m \"…\"` qutini yopib, ichida nima borligini yozadi.\n\nAvval papka repozitoriyga aylanishi kerak: `git init`, umrida bir marta.",
            ] },
            { code: "git init\ngit status                        # what is going on?\ngit add poem.txt                  # into the box\ngit commit -m \"Write a poem\"      # close and sign" },
            { p: [
              "Try it. There is a file poem.txt in this folder. `ls` shows the files, `cat poem.txt` shows what is in it.",
              "Попробуйте. В этой папке лежит файл poem.txt. `ls` показывает файлы, `cat poem.txt` показывает, что внутри.",
              "Sinab ko‘ring. Bu papkada poem.txt fayli bor. `ls` fayllarni, `cat poem.txt` ichidagini ko‘rsatadi.",
            ] },
            { terminal: ['echo "Snow falls softly" > poem.txt'] },
          ],
          checks: [
            { kind: "choice", q: ["What does git add do?", "Что делает git add?", "git add nima qiladi?"], options: [["prepares files for the next commit", "готовит файлы к следующему коммиту", "fayllarni keyingi kommitga tayyorlaydi"], ["saves them for ever", "сохраняет их навсегда", "ularni abadiy saqlaydi"], ["sends them to the internet", "отправляет в интернет", "internetga yuboradi"], ["creates a file", "создаёт файл", "fayl yaratadi"]], why: ["Only commit saves. Add puts into the box.", "Сохраняет только commit. Add кладёт в коробку.", "Faqat commit saqlaydi. Add qutiga soladi."] },
            { kind: "git", q: ["Make this folder a repository and save the file plan.txt with the message: Add plan", "Сделайте папку репозиторием и сохраните файл plan.txt с сообщением: Add plan", "Papkani repozitoriyga aylantiring va plan.txt faylini shu xabar bilan saqlang: Add plan"], setup: ['echo "Learn git" > plan.txt'], goals: [[{ repo: true }, ["The folder is a repository", "Папка стала репозиторием", "Papka repozitoriy bo‘ldi"]], [{ message: "Add plan" }, ["There is a commit \"Add plan\"", "Есть коммит «Add plan»", "«Add plan» kommiti bor"]], [{ saved: ["plan.txt", "Learn git"] }, ["plan.txt is in it", "В нём есть plan.txt", "Unda plan.txt bor"]]], hint: ["git init, then git add plan.txt, then git commit -m \"Add plan\"", "git init, потом git add plan.txt, потом git commit -m \"Add plan\"", "git init, keyin git add plan.txt, keyin git commit -m \"Add plan\""], solution: ["git init", "git add plan.txt", 'git commit -m "Add plan"'] },
          ],
        },
        {
          slug: "status-diff-log",
          title: ["What has changed?", "Что изменилось?", "Nima o‘zgardi?"],
          goal: ["Look before you save.", "Смотреть перед тем, как сохранить.", "Saqlashdan oldin qarash."],
          blocks: [
            { p: [
              "Three commands that change nothing, so use them as often as you like:\n`git status`: which files are changed, which are in the box;\n`git diff`: which lines (`+` added, `-` removed);\n`git log`: the history, the newest on top.",
              "Три команды, которые ничего не меняют, поэтому пользуйтесь ими сколько хотите:\n`git status`: какие файлы изменены и какие уже в коробке;\n`git diff`: какие строки (`+` добавлены, `-` убраны);\n`git log`: история, сверху самое новое.",
              "Hech narsani o‘zgartirmaydigan uch buyruq, xohlagancha ishlating:\n`git status`: qaysi fayllar o‘zgargan, qaysilari qutida;\n`git diff`: qaysi qatorlar (`+` qo‘shilgan, `-` olingan);\n`git log`: tarix, eng yangisi tepada.",
            ] },
            { p: [
              "In this terminal `echo \"text\" > file` writes a text into a file, and `>>` adds a line at the end. Add a line to menu.txt and look at all three commands.",
              "В этом терминале `echo \"текст\" > файл` записывает текст в файл, а `>>` добавляет строку в конец. Добавьте строку в menu.txt и посмотрите все три команды.",
              "Bu terminalda `echo \"matn\" > fayl` faylga matn yozadi, `>>` oxiriga qator qo‘shadi. menu.txt ga qator qo‘shib, uchala buyruqni ko‘ring.",
            ] },
            { terminal: [...CAFE] },
            { note: [
              "A good message continues the phrase \"This commit will …\": Add prices, Fix login, Remove old photos. \"Changes\" or \"asdf\" say nothing to anybody, even to you in a month.",
              "Хорошее сообщение говорит, что делает коммит: Add prices, Fix login, Remove old photos. «Изменения» или «asdf» никому ничего не скажут, даже вам через месяц.",
              "Yaxshi xabar kommit nima qilishini aytadi: Add prices, Fix login, Remove old photos. «O‘zgarishlar» yoki «asdf» hech kimga, bir oydan keyin o‘zingizga ham hech narsa aytmaydi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["Which message is the best?", "Какое сообщение самое лучшее?", "Qaysi xabar eng yaxshi?"], options: ["Fix wrong price of coffee", "update", "asdf", "Changes in files"], why: ["It says what and where, and you will find it in a year.", "Видно, что и где изменилось, и его можно найти через год.", "Nima va qayerda ekani ko‘rinadi, bir yildan keyin ham topiladi."] },
            { kind: "git", q: ["Look at the difference with git diff. Then save the change with the message: Add cake", "Посмотрите разницу через git diff. Затем сохраните изменение с сообщением: Add cake", "Farqni git diff bilan ko‘ring. Keyin o‘zgarishni shu xabar bilan saqlang: Add cake"], setup: [...CAFE, 'echo "Cake 18000" >> menu.txt'], goals: [[{ used: "diff" }, ["You looked at git diff", "Вы посмотрели git diff", "git diff ni ko‘rdingiz"]], [{ message: "Add cake" }, ["There is a commit \"Add cake\"", "Есть коммит «Add cake»", "«Add cake» kommiti bor"]], [{ clean: true }, ["Nothing is left unsaved", "Ничего не осталось несохранённым", "Saqlanmagan narsa qolmadi"]]], hint: ["git diff, git add menu.txt, git commit -m \"Add cake\"", "git diff, git add menu.txt, git commit -m \"Add cake\"", "git diff, git add menu.txt, git commit -m \"Add cake\""], solution: ["git diff", "git add menu.txt", 'git commit -m "Add cake"'] },
          ],
        },
        {
          slug: "undo",
          title: ["Take it back", "Вернуть назад", "Orqaga qaytarish"],
          goal: ["Undo a mistake before it's saved.", "Отменить ошибку до сохранения.", "Saqlashdan oldin xatoni bekor qilish."],
          blocks: [
            { p: [
              "You have spoiled a file? `git restore menu.txt` returns the last saved version.\nPut a wrong file into the box? `git restore --staged secret.txt` takes it out of the box, and the file itself stays.",
              "Испортили файл? `git restore menu.txt` вернёт последнюю сохранённую версию.\nПоложили в коробку лишнее? `git restore --staged secret.txt` вынет файл из коробки, а сам он останется.",
              "Faylni buzdingizmi? `git restore menu.txt` oxirgi saqlangan versiyani qaytaradi.\nQutiga ortiqcha narsa soldingizmi? `git restore --staged secret.txt` uni qutidan oladi, faylning o‘zi qoladi.",
            ] },
            { note: [
              "`git restore` without `--staged` throws your unsaved lines away for ever. Look at `git diff` first.",
              "`git restore` без `--staged` навсегда выбрасывает несохранённые строки. Сначала посмотрите `git diff`.",
              "`--staged` siz `git restore` saqlanmagan qatorlarni butunlay tashlab yuboradi. Avval `git diff` ga qarang.",
            ] },
            { p: [
              "And what mustn't get into git at all goes into the file `.gitignore`: passwords, keys, heavy folders. Git will stop noticing them.",
              "А то, что вообще не должно попадать в git, записывают в файл `.gitignore`: пароли, ключи, тяжёлые папки. Git перестанет их замечать.",
              "Git ga umuman tushmasligi kerak narsalar `.gitignore` fayliga yoziladi: parol, kalit, og‘ir papkalar. Git ularni sezmay qo‘yadi.",
            ] },
            { code: "echo \".env\" > .gitignore\ngit add .gitignore\ngit commit -m \"Ignore secrets\"" },
          ],
          checks: [
            { kind: "git", q: ["Somebody has replaced the menu with nonsense. Bring back the saved version of menu.txt.", "Кто-то заменил меню на чепуху. Верните сохранённую версию menu.txt.", "Kimdir menyuni bema’ni narsaga almashtirdi. menu.txt ning saqlangan versiyasini qaytaring."], setup: [...CAFE, 'echo "ha ha ha" > menu.txt'], goals: [[{ used: "restore" }, ["You used git restore", "Вы использовали git restore", "git restore ishlatdingiz"]], [{ clean: true }, ["The file is as it was saved", "Файл такой, каким был сохранён", "Fayl saqlangandagidek"]]], hint: ["git restore menu.txt", "git restore menu.txt", "git restore menu.txt"], solution: ["git restore menu.txt"] },
            { kind: "git", q: ["The file .env with a password is already in the box! Take it out, make git ignore it, and save .gitignore with the message: Ignore secrets", "Файл .env с паролем уже в коробке! Выньте его, сделайте так, чтобы git его не замечал, и сохраните .gitignore с сообщением: Ignore secrets", "Parolli .env fayli allaqachon qutida! Uni oling, git sezmaydigan qiling va .gitignore ni shu xabar bilan saqlang: Ignore secrets"], setup: [...CAFE, 'echo "PASSWORD=12345" > .env', "git add .env"], goals: [[{ notStaged: ".env" }, [".env isn't in the box, but it still exists", ".env не в коробке, но на месте", ".env qutida emas, lekin joyida"]], [{ saved: [".env", null] }, [".env hasn't been saved in git", ".env не сохранён в git", ".env git da saqlanmagan"]], [{ saved: [".gitignore", ".env"] }, [".gitignore is saved", ".gitignore сохранён", ".gitignore saqlangan"]], [{ message: "Ignore secrets" }, ["The message is right", "Сообщение верное", "Xabar to‘g‘ri"]]], hint: ["git restore --staged .env, then echo \".env\" > .gitignore, git add .gitignore, git commit -m \"Ignore secrets\"", "git restore --staged .env, потом echo \".env\" > .gitignore, git add .gitignore, git commit -m \"Ignore secrets\"", "git restore --staged .env, keyin echo \".env\" > .gitignore, git add .gitignore, git commit -m \"Ignore secrets\""], solution: ["git restore --staged .env", 'echo ".env" > .gitignore', "git add .gitignore", 'git commit -m "Ignore secrets"'] },
          ],
        },
      ],
    },
    {
      title: ["Branches", "Ветки", "Shoxlar"],
      lessons: [
        {
          slug: "branches",
          title: ["A safe place for experiments", "Безопасное место для опытов", "Tajriba uchun xavfsiz joy"],
          goal: ["Try something without spoiling the main version.", "Пробовать новое, не портя главную версию.", "Asosiy versiyani buzmay sinab ko‘rish."],
          blocks: [
            { p: [
              "A branch is a parallel version of the project. The main one is called `main`, and it should always work. A new idea gets a branch of its own.\n`git switch -c summer` makes a branch and moves you there. `git switch main` brings you back, and the files in the folder change at once.",
              "Ветка это параллельная версия проекта. Главная называется `main`, и она всегда должна работать. Для новой идеи делают свою ветку.\n`git switch -c summer` создаёт ветку и переводит вас туда. `git switch main` возвращает обратно, и файлы в папке сразу меняются.",
              "Shox loyihaning parallel versiyasi. Asosiysi `main`, u doim ishlashi kerak. Yangi g‘oyaga o‘z shoxi ochiladi.\n`git switch -c summer` shox yaratib, sizni u yerga o‘tkazadi. `git switch main` qaytaradi va papkadagi fayllar darhol o‘zgaradi.",
            ] },
            { code: "git switch -c summer          # make a branch and go there\necho \"Ice tea 9000\" >> menu.txt\ngit add .\ngit commit -m \"Add ice tea\"\ngit switch main               # there is no ice tea here\ngit branch                    # which branches are there?" },
            { p: [
              "Do it here, and look at `cat menu.txt` in both branches.",
              "Проделайте это здесь и посмотрите `cat menu.txt` в обеих ветках.",
              "Buni shu yerda bajaring va ikkala shoxda `cat menu.txt` ga qarang.",
            ] },
            { terminal: [...CAFE] },
          ],
          checks: [
            { kind: "choice", q: ["You are in the branch summer and have made a commit. What has changed in main?", "Вы в ветке summer и сделали коммит. Что изменилось в main?", "summer shoxida kommit qildingiz. main da nima o‘zgardi?"], options: [["nothing", "ничего", "hech narsa"], ["the same as in summer", "то же, что в summer", "summer dagi bilan bir xil"], ["it was deleted", "она удалилась", "u o‘chdi"], ["only the message", "только сообщение", "faqat xabar"]], why: ["Branches live apart until you merge them.", "Ветки живут отдельно, пока вы их не сольёте.", "Birlashtirmaguningizcha shoxlar alohida yashaydi."] },
            { kind: "git", q: ["Make a branch breakfast. In it, add the line Omelette 15000 to menu.txt and save with the message: Add omelette. Then return to main.", "Создайте ветку breakfast. В ней добавьте в menu.txt строку Omelette 15000 и сохраните с сообщением: Add omelette. Потом вернитесь в main.", "breakfast shoxini yarating. Unda menu.txt ga Omelette 15000 qatorini qo‘shib, shu xabar bilan saqlang: Add omelette. Keyin main ga qayting."], setup: [...CAFE], goals: [[{ branch: "breakfast" }, ["There is a branch breakfast", "Есть ветка breakfast", "breakfast shoxi bor"]], [{ used: "commit" }, ["A commit is made in it", "В ней сделан коммит", "Unda kommit qilindi"]], [{ on: "main" }, ["You are in main", "Вы в main", "Siz main dasiz"]], [{ saved: ["menu.txt", "Tea 5000\nCoffee 12000"] }, ["There's no omelette in main", "В main омлета нет", "main da omlet yo‘q"]]], hint: ["git switch -c breakfast, echo \"Omelette 15000\" >> menu.txt, git add ., git commit -m \"Add omelette\", git switch main", "git switch -c breakfast, echo \"Omelette 15000\" >> menu.txt, git add ., git commit -m \"Add omelette\", git switch main", "git switch -c breakfast, echo \"Omelette 15000\" >> menu.txt, git add ., git commit -m \"Add omelette\", git switch main"], solution: ["git switch -c breakfast", 'echo "Omelette 15000" >> menu.txt', "git add .", 'git commit -m "Add omelette"', "git switch main"] },
          ],
        },
        {
          slug: "merge",
          title: ["Together again: merge", "Снова вместе: merge", "Yana birga: merge"],
          goal: ["Bring a finished idea into the main version.", "Перенести готовую идею в главную версию.", "Tayyor g‘oyani asosiy versiyaga o‘tkazish."],
          blocks: [
            { p: [
              "The experiment has worked. Go to the branch that should receive it, usually `main`, and say `git merge summer`: \"bring here what is in summer\".\nAfterwards the branch isn't needed: `git branch -d summer`. The commits stay in the history.",
              "Опыт удался. Перейдите в ветку, которая должна его получить, обычно это `main`, и скажите `git merge summer`: «принеси сюда то, что в summer».\nПосле этого ветка не нужна: `git branch -d summer`. Коммиты останутся в истории.",
              "Tajriba muvaffaqiyatli. Uni olishi kerak shoxga, odatda `main` ga o‘ting va `git merge summer` deng: «summer dagini bu yerga olib kel».\nKeyin shox kerak emas: `git branch -d summer`. Kommitlar tarixda qoladi.",
            ] },
            { code: "git switch main\ngit merge summer\ngit branch -d summer\ngit log" },
            { p: [
              "If main hasn't changed in the meantime, git simply moves it forward (fast-forward). If both have changed, it makes a special commit with two parents.",
              "Если main за это время не менялась, git просто двигает её вперёд (fast-forward). Если менялись обе, он создаёт особый коммит с двумя родителями.",
              "Bu orada main o‘zgarmagan bo‘lsa, git uni shunchaki oldinga suradi (fast-forward). Ikkalasi o‘zgargan bo‘lsa, ikki ota-onali maxsus kommit yaratadi.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["You want the changes from login to come into main. In which branch do you type git merge login?", "Изменения из login должны попасть в main. В какой ветке набирать git merge login?", "login dagi o‘zgarishlar main ga kelishi kerak. git merge login qaysi shoxda yoziladi?"], options: ["main", "login", ["in any", "в любой", "istalganida"], ["in a new one", "в новой", "yangisida"]], why: ["Merge brings into the branch where you are standing.", "Merge приносит туда, где вы стоите.", "Merge siz turgan shoxga olib keladi."] },
            { kind: "git", q: ["The branch desserts is ready. Merge it into main and delete it.", "Ветка desserts готова. Влейте её в main и удалите.", "desserts shoxi tayyor. Uni main ga birlashtiring va o‘chiring."], setup: [...CAFE, "git switch -c desserts", 'echo "Halva 8000" > desserts.txt', "git add .", 'git commit -m "Add desserts"'], goals: [[{ on: "main" }, ["You are in main", "Вы в main", "Siz main dasiz"]], [{ message: "Add desserts" }, ["The desserts are in main", "Десерты есть в main", "Shirinliklar main da"]], [{ noBranch: "desserts" }, ["The branch desserts is deleted", "Ветка desserts удалена", "desserts shoxi o‘chirilgan"]]], hint: ["First git switch main, then git merge desserts, then git branch -d desserts", "Сначала git switch main, потом git merge desserts, потом git branch -d desserts", "Avval git switch main, keyin git merge desserts, keyin git branch -d desserts"], solution: ["git switch main", "git merge desserts", "git branch -d desserts"] },
          ],
        },
        {
          slug: "conflicts",
          title: ["When git asks you: a conflict", "Когда git спрашивает вас: конфликт", "Git sizdan so‘raganda: konflikt"],
          goal: ["Stay calm and choose.", "Не пугаться и выбрать.", "Qo‘rqmay tanlash."],
          blocks: [
            { p: [
              "Two branches have changed the same line in different ways. Git doesn't know who is right, and asks you. This isn't an error, it's a question.\nIn the file you will see both versions:",
              "Две ветки изменили одну и ту же строку по-разному. Git не знает, кто прав, и спрашивает вас. Это не ошибка, а вопрос.\nВ файле вы увидите обе версии:",
              "Ikki shox bitta qatorni turlicha o‘zgartirgan. Git kim haqligini bilmaydi va sizdan so‘raydi. Bu xato emas, savol.\nFaylda ikkala versiyani ko‘rasiz:",
            ] },
            { code: "<<<<<<< HEAD\nTea 6000\n=======\nTea 5500\n>>>>>>> sale" },
            { p: [
              "Above is your version, below is the other one. Three steps:\n1. make the file as it should be, without the signs `<<<`, `===`, `>>>`;\n2. `git add` this file: \"I have decided\";\n3. `git commit`.",
              "Сверху ваша версия, снизу другая. Три шага:\n1. сделайте файл таким, каким он должен быть, без знаков `<<<`, `===`, `>>>`;\n2. `git add` этому файлу: «я решил»;\n3. `git commit`.",
              "Tepada sizning versiyangiz, pastda boshqasi. Uch qadam:\n1. faylni kerakli holga keltiring, `<<<`, `===`, `>>>` belgilarisiz;\n2. shu faylga `git add`: «men qaror qildim»;\n3. `git commit`.",
            ] },
          ],
          checks: [
            { kind: "choice", q: ["What does a conflict mean?", "Что значит конфликт?", "Konflikt nimani bildiradi?"], options: [["The same place was changed in two ways, and a person must choose.", "Одно место изменили двумя способами, и выбрать должен человек.", "Bitta joy ikki xil o‘zgartirilgan, odam tanlashi kerak."], ["The repository is broken.", "Репозиторий сломан.", "Repozitoriy buzilgan."], ["You have lost your files.", "Вы потеряли файлы.", "Fayllaringiz yo‘qoldi."], ["Git needs an update.", "Git пора обновить.", "Git ni yangilash kerak."]], why: ["Both versions are safe until you decide.", "Обе версии целы, пока вы не решите.", "Siz qaror qilguncha ikkala versiya ham butun."] },
            { kind: "git", q: ["In main tea costs 6000, in the branch sale 5500. Merge sale into main. The right price is: Tea 5500. Save with the message: Merge sale", "В main чай стоит 6000, в ветке sale 5500. Влейте sale в main. Правильная цена: Tea 5500. Сохраните с сообщением: Merge sale", "main da choy 6000, sale shoxida 5500. sale ni main ga birlashtiring. To‘g‘ri narx: Tea 5500. Shu xabar bilan saqlang: Merge sale"], setup: ["git init", 'echo "Tea 5000" > menu.txt', "git add .", 'git commit -m "Add tea"', "git switch -c sale", 'echo "Tea 5500" > menu.txt', "git add .", 'git commit -m "Sale price"', "git switch main", 'echo "Tea 6000" > menu.txt', "git add .", 'git commit -m "New price"'], goals: [[{ merged: "sale" }, ["sale is merged into main", "sale влита в main", "sale main ga birlashtirilgan"]], [{ saved: ["menu.txt", "Tea 5500"] }, ["In the file there is only: Tea 5500", "В файле только: Tea 5500", "Faylda faqat: Tea 5500"]], [{ message: "Merge sale" }, ["The message is right", "Сообщение верное", "Xabar to‘g‘ri"]]], hint: ["git merge sale, look: cat menu.txt. Then echo \"Tea 5500\" > menu.txt, git add menu.txt, git commit -m \"Merge sale\"", "git merge sale, посмотрите: cat menu.txt. Потом echo \"Tea 5500\" > menu.txt, git add menu.txt, git commit -m \"Merge sale\"", "git merge sale, qarang: cat menu.txt. Keyin echo \"Tea 5500\" > menu.txt, git add menu.txt, git commit -m \"Merge sale\""], solution: ["git merge sale", 'echo "Tea 5500" > menu.txt', "git add menu.txt", 'git commit -m "Merge sale"'] },
          ],
        },
      ],
    },
    {
      title: ["With others", "Вместе с другими", "Boshqalar bilan"],
      lessons: [
        {
          slug: "github",
          title: ["Into the cloud: GitHub", "В облако: GitHub", "Bulutga: GitHub"],
          goal: ["Send your project to a server and get news from it.", "Отправить проект на сервер и получать оттуда новое.", "Loyihani serverga yuborish va yangiliklarni olish."],
          blocks: [
            { p: [
              "Git is a program on your computer. GitHub is a site that keeps copies of repositories. If the laptop drowns in tea, the project is alive.\nFirst we tell git the address, once. By tradition the server is called `origin`.",
              "Git это программа на вашем компьютере. GitHub это сайт, который хранит копии репозиториев. Утонет ноутбук в чае, а проект жив.\nСначала один раз сообщаем git адрес. По традиции сервер называют `origin`.",
              "Git kompyuteringizdagi dastur. GitHub repozitoriylar nusxasini saqlaydigan sayt. Noutbukka choy to‘kilsa ham, loyiha tirik.\nAvval git ga manzilni bir marta aytamiz. An’anaga ko‘ra server `origin` deyiladi.",
            ] },
            { code: "git remote add origin https://github.com/me/cafe.git\ngit push -u origin main     # the first time\ngit push                    # later it is enough\ngit pull                    # bring what others have done" },
            { p: [
              "`push` sends your commits, `pull` brings other people's. If somebody has sent theirs before you, git will refuse your push: first `git pull`, then `git push`.\nA new computer? `git clone <address>` downloads the whole project with its history.",
              "`push` отправляет ваши коммиты, `pull` приносит чужие. Если кто-то отправил своё раньше вас, git откажет: сначала `git pull`, потом `git push`.\nНовый компьютер? `git clone <адрес>` скачает весь проект вместе с историей.",
              "`push` kommitlaringizni yuboradi, `pull` boshqalarnikini olib keladi. Kimdir sizdan oldin yuborgan bo‘lsa, git rad etadi: avval `git pull`, keyin `git push`.\nYangi kompyutermi? `git clone <manzil>` butun loyihani tarixi bilan yuklab oladi.",
            ] },
            { note: [
              "Everybody can see a public repository, with its whole history. Before the first push, check that there are no passwords in it.",
              "Открытый репозиторий видят все, вместе со всей историей. Перед первым push проверьте, что в нём нет паролей.",
              "Ochiq repozitoriyni butun tarixi bilan hamma ko‘radi. Birinchi push dan oldin unda parol yo‘qligini tekshiring.",
            ] },
          ],
          checks: [
            { kind: "git", q: ["Connect the server https://github.com/me/cafe.git under the name origin and send main there.", "Подключите сервер https://github.com/me/cafe.git под именем origin и отправьте туда main.", "https://github.com/me/cafe.git serverini origin nomi bilan ulang va main ni yuboring."], setup: [...CAFE], goals: [[{ used: "remote" }, ["The server is connected", "Сервер подключён", "Server ulangan"]], [{ pushed: "main" }, ["main is on the server", "main на сервере", "main serverda"]]], hint: ["git remote add origin https://github.com/me/cafe.git, then git push -u origin main", "git remote add origin https://github.com/me/cafe.git, потом git push -u origin main", "git remote add origin https://github.com/me/cafe.git, keyin git push -u origin main"], solution: ["git remote add origin https://github.com/me/cafe.git", "git push -u origin main"] },
            { kind: "git", q: ["Your friend has added soup.txt on the server, and you have a new commit too. Try to send yours. If git refuses, bring your friend's work first.", "Друг добавил на сервер soup.txt, а у вас тоже есть новый коммит. Попробуйте отправить свой. Если git откажет, сначала принесите работу друга.", "Do‘stingiz serverga soup.txt qo‘shdi, sizda ham yangi kommit bor. O‘zingiznikini yuborib ko‘ring. Git rad etsa, avval do‘stingiz ishini oling."], setup: [...CAFE, "git remote add origin https://github.com/me/cafe.git", "git push -u origin main", 'teammate soup.txt "Shurpa 20000" "Add soup"', 'echo "Cake 18000" >> menu.txt', "git add .", 'git commit -m "Add cake"'], goals: [[{ message: "Add soup" }, ["Your friend's commit is here", "Коммит друга у вас", "Do‘stingiz kommiti sizda"]], [{ message: "Add cake" }, ["Your commit is in its place", "Ваш коммит на месте", "Kommitingiz joyida"]], [{ pushed: "main" }, ["Everything is on the server", "Всё на сервере", "Hammasi serverda"]]], hint: ["git push will refuse. Then git pull and once more git push.", "git push откажет. Тогда git pull и снова git push.", "git push rad etadi. Shunda git pull va yana git push."], solution: ["git push", "git pull", "git push"] },
          ],
        },
        {
          slug: "team",
          title: ["How a team works", "Как работает команда", "Jamoa qanday ishlaydi"],
          goal: ["Understand pull requests and begin a portfolio.", "Понять pull request и начать портфолио.", "Pull request ni tushunish va portfolio boshlash."],
          blocks: [
            { p: [
              "In a team nobody writes straight into main. The path of each change is the same:\n1. a new branch;\n2. commits;\n3. push the branch;\n4. on GitHub a pull request: \"please look and take it\";\n5. others read, ask, suggest;\n6. merge.",
              "В команде никто не пишет прямо в main. Путь каждого изменения одинаков:\n1. новая ветка;\n2. коммиты;\n3. push этой ветки;\n4. на GitHub pull request: «посмотрите и примите»;\n5. другие читают, спрашивают, советуют;\n6. слияние.",
              "Jamoada hech kim to‘g‘ridan-to‘g‘ri main ga yozmaydi. Har o‘zgarish yo‘li bir xil:\n1. yangi shox;\n2. kommitlar;\n3. shu shoxni push qilish;\n4. GitHub’da pull request: «qarang va qabul qiling»;\n5. boshqalar o‘qiydi, so‘raydi, maslahat beradi;\n6. birlashtirish.",
            ] },
            { p: [
              "When they criticise your code, they criticise the code, not you. This is the fastest way to learn. When you read someone else's, begin with a question: \"Why here?\" rather than \"Wrong!\".\n\nYour GitHub page is your portfolio. Two or three small finished projects with a clear `README.md` (what it does, how to start it, a picture) say more than a list of courses.",
              "Когда критикуют ваш код, критикуют код, а не вас. Это самый быстрый способ учиться. Читая чужой, начинайте с вопроса: «Почему здесь так?», а не «Неправильно!».\n\nВаша страница на GitHub это портфолио. Два-три маленьких законченных проекта с понятным `README.md` (что делает, как запустить, картинка) скажут больше, чем список курсов.",
              "Kodingizni tanqid qilishsa, kodni tanqid qilishadi, sizni emas. Bu o‘rganishning eng tez yo‘li. Birovnikini o‘qiganda «Noto‘g‘ri!» emas, «Nega bu yerda shunday?» degan savoldan boshlang.\n\nGitHub sahifangiz portfoliongiz. Tushunarli `README.md` li (nima qiladi, qanday ishga tushadi, rasm) ikki-uch tugallangan kichik loyiha kurslar ro‘yxatidan ko‘ra ko‘proq gapiradi.",
            ] },
            { code: "# My cafe\n\nA page with the menu of a small cafe.\n\n## How to start\nOpen index.html in a browser.\n\n## What I learned\nFlexbox, and how to solve a merge conflict." },
          ],
          checks: [
            { kind: "choice", q: ["What is a pull request?", "Что такое pull request?", "Pull request nima?"], options: [["a request to look at a branch and merge it", "просьба посмотреть ветку и влить её", "shoxni ko‘rib, birlashtirish so‘rovi"], ["a command that deletes a branch", "команда, которая удаляет ветку", "shoxni o‘chiradigan buyruq"], ["a request for a password", "запрос пароля", "parol so‘rovi"], ["a copy of the whole site", "копия всего сайта", "butun sayt nusxasi"]], why: ["It is a feature of GitHub, not of git itself.", "Это возможность GitHub, а не самого git.", "Bu git ning emas, GitHub’ning imkoniyati."] },
            { kind: "git", q: ["Prepare a branch for a pull request: make a branch readme, add README.md with the text My cafe, save with the message Add readme and send the branch to the server.", "Подготовьте ветку для pull request: создайте ветку readme, добавьте README.md с текстом My cafe, сохраните с сообщением Add readme и отправьте ветку на сервер.", "Pull request uchun shox tayyorlang: readme shoxini yarating, My cafe matnli README.md qo‘shing, Add readme xabari bilan saqlang va shoxni serverga yuboring."], setup: [...CAFE, "git remote add origin https://github.com/me/cafe.git", "git push -u origin main"], goals: [[{ on: "readme" }, ["You are in the branch readme", "Вы в ветке readme", "Siz readme shoxidasiz"]], [{ saved: ["README.md", "My cafe"] }, ["README.md is saved", "README.md сохранён", "README.md saqlangan"]], [{ message: "Add readme" }, ["The message is right", "Сообщение верное", "Xabar to‘g‘ri"]], [{ pushed: "readme" }, ["The branch is on the server", "Ветка на сервере", "Shox serverda"]]], hint: ["git switch -c readme, echo \"My cafe\" > README.md, git add ., git commit -m \"Add readme\", git push -u origin readme", "git switch -c readme, echo \"My cafe\" > README.md, git add ., git commit -m \"Add readme\", git push -u origin readme", "git switch -c readme, echo \"My cafe\" > README.md, git add ., git commit -m \"Add readme\", git push -u origin readme"], solution: ["git switch -c readme", 'echo "My cafe" > README.md', "git add .", 'git commit -m "Add readme"', "git push -u origin readme"] },
          ],
        },
      ],
    },
  ],
};
