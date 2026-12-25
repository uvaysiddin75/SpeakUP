import type { GrammarUnit } from "@/data/grammar/types";

export const UNIT_5: GrammarUnit = {
  slug: "rules-and-advice",
  title: "5. Rules and advice",
  description: "Say what is necessary, allowed, wise or possible.",
  lessons: [
    {
      slug: "must-mustnt",
      title: "You must, you mustn't",
      goal: { en: "Talk about strong rules.", ru: "Говорить о строгих правилах.", uz: "Qat’iy qoidalar haqida gapirish." },
      rule: {
        en: [
          "must + verb = it is very important or it is a rule.\nYou must stop at a red light.",
          "mustn't = it is forbidden: You mustn't smoke here.",
          "No to after must, and no s: She must go. In the past we say had to: I had to go.",
        ],
        ru: [
          "must + глагол: это обязательно.\nYou must stop at a red light. На красный нужно остановиться.",
          "mustn't: это запрещено.\nYou mustn't smoke here. Здесь курить нельзя.",
          "После must нет to, а у he и she нет s: She must go.\n\nВ прошедшем времени must меняется на had to: I had to go.",
        ],
        uz: [
          "must + fe’l: bu majburiy.\nYou must stop at a red light. Qizil chiroqda to‘xtash shart.",
          "mustn't: bu taqiqlangan.\nYou mustn't smoke here. Bu yerda chekish mumkin emas.",
          "must dan keyin to yo‘q, he va she bilan s ham yo‘q: She must go.\n\nO‘tgan zamonda must o‘rniga had to keladi: I had to go.",
        ],
      },
      forms: [
        ["Necessary", "Forbidden"],
        ["You must wear a helmet.", "You mustn't touch the wires."],
        ["He must be on time.", "He mustn't be late."],
      ],
      examples: [
        ["You must wear a seat belt.", "Нужно пристёгивать ремень.", "Xavfsizlik kamarini taqish shart."],
        ["You mustn't touch this. It's hot.", "Это нельзя трогать. Горячо.", "Bunga tegish mumkin emas. Issiq."],
        ["We must be quiet in the library.", "В библиотеке нужно вести себя тихо.", "Kutubxonada jim bo‘lishimiz kerak."],
        ["I must call my mother today.", "Сегодня я обязательно должен позвонить маме.", "Bugun onamga albatta qo‘ng‘iroq qilishim kerak."],
        ["Children mustn't play here.", "Детям здесь играть нельзя.", "Bolalar bu yerda o‘ynashi mumkin emas."],
      ],
      mistakes: [
        ["You must to go.", "You must go.", "После must нет to.", "must dan keyin to yo‘q."],
        ["You don't must smoke.", "You mustn't smoke.", "Запрет: mustn't.", "Taqiq: mustn't."],
      ],
      gaps: [
        ["You ___ stop when the light is red.", "must", "mustn't", "musts"],
        ["You ___ swim here. There are sharks!", "mustn't", "must", "don't must"],
        ["She must ___ this medicine every day.", "take", "to take", "takes"],
        ["We ___ tell him. It's a secret.", "mustn't", "must", "must to"],
        ["He ___ show his passport at the border.", "must", "musts", "must to"],
        ["Last night I ___ work until ten.", "had to", "must", "musted"],
        ["You mustn't ___ your phone in the exam.", "use", "to use", "using"],
        ["The baby is asleep. We ___ be quiet.", "must", "mustn't", "must to"],
      ],
      picks: [
        ["You must listen to me.", "You must to listen to me.", "You must listening to me."],
        ["He mustn't be late.", "He doesn't must be late.", "He mustn't to be late."],
        ["I had to go home early yesterday.", "I must go home early yesterday.", "I musted go home early yesterday."],
        ["She must drink more water.", "She musts drink more water.", "She must drinks more water."],
      ],
      extra: {
        text: "Rules of the mountain hut. You must take off your boots at the door. You mustn't cook inside after nine. Everybody must bring wood for the fire. You mustn't feed the foxes, even if they look sad. You must write your name in the red book before you leave, so we know you are safe. And you must try the apple cake. This last one isn't really a rule, but nobody breaks it.",
        questions: [
          ["What must guests do at the door?", "Take off their boots", "Write their name", "Bring a cake"],
          ["Why do people write their names?", "So others know they are safe", "To pay for the room", "To get some wood"],
          ["Which \"rule\" is a joke?", "Try the apple cake", "Don't feed the foxes", "Bring wood"],
        ],
        task: { en: "Write 6 rules for your room, class or team.", ru: "Напишите 6 правил для вашей комнаты, класса или команды.", uz: "Xonangiz, sinfingiz yoki jamoangiz uchun 6 ta qoida yozing." },
        model: "You must knock before you come in. You mustn't touch my computer. You must close the door. You mustn't eat on my bed. Everybody must be kind. You mustn't wake me up on Sunday!",
      },
    },
    {
      slug: "have-to",
      title: "I have to, I don't have to",
      goal: { en: "Say what is necessary and what isn't.", ru: "Сказать, что нужно и что необязательно.", uz: "Nima kerak va nima shart emasligini aytish." },
      rule: {
        en: [
          "have to / has to + verb = it is necessary, because of a rule or a situation.\nI have to get up at six. She has to wear a uniform.",
          "don't have to = it isn't necessary, but you can. mustn't = it is forbidden. These are very different!",
          "Questions use do / does: Do you have to work today?\nPast: had to, didn't have to.",
        ],
        ru: [
          "have to / has to + глагол: приходится, нужно по правилам или обстоятельствам.\nI have to get up at six. Мне приходится вставать в шесть.",
          "don't have to значит «необязательно»: можно, но не нужно.\nmustn't значит «нельзя».\n\nYou don't have to come. Можешь не приходить.\nYou mustn't come. Тебе нельзя приходить.",
          "Вопрос с do / does: Do you have to work today? Does she have to go?\n\nПрошедшее: had to, didn't have to.",
        ],
        uz: [
          "have to / has to + fe’l: qoida yoki vaziyat tufayli kerak, majbur.\nI have to get up at six. Oltida turishimga to‘g‘ri keladi.",
          "don't have to «shart emas» degani: mumkin, lekin kerak emas.\nmustn't «mumkin emas» degani.\n\nYou don't have to come. Kelishing shart emas.\nYou mustn't come. Kelishing mumkin emas.",
          "Savol do / does bilan: Do you have to work today? Does she have to go?\n\nO‘tgan zamon: had to, didn't have to.",
        ],
      },
      forms: [
        ["+", "– (not necessary)", "?"],
        ["I have to go.", "I don't have to go.", "Do you have to go?"],
        ["He has to pay.", "He doesn't have to pay.", "Does he have to pay?"],
        ["We had to wait.", "We didn't have to wait.", "Did you have to wait?"],
      ],
      examples: [
        ["I have to get up at six.", "Мне нужно вставать в шесть.", "Oltida turishim kerak."],
        ["She has to wear a uniform.", "Ей приходится носить форму.", "U forma kiyishi kerak."],
        ["You don't have to pay. It's free.", "Платить не нужно. Это бесплатно.", "To‘lash shart emas. Bu bepul."],
        ["Do we have to wait?", "Нам нужно ждать?", "Kutishimiz kerakmi?"],
        ["We had to walk home.", "Нам пришлось идти домой пешком.", "Uyga piyoda ketishimizga to‘g‘ri keldi."],
      ],
      mistakes: [
        ["He don't has to go.", "He doesn't have to go.", "После doesn't всегда have.", "doesn't dan keyin doim have."],
        ["You mustn't pay, it's free.", "You don't have to pay, it's free.", "Mustn't значит «запрещено», а здесь «необязательно».", "mustn't «taqiqlangan», bu yerda esa «shart emas»."],
      ],
      gaps: [
        ["My father ___ to work on Saturdays.", "has", "have", "must"],
        ["It's Sunday. I ___ have to get up early.", "don't", "mustn't", "not"],
        ["___ you have to go now?", "Do", "Are", "Have"],
        ["She doesn't ___ to cook tonight. We're having pizza.", "have", "has", "must"],
        ["Yesterday we ___ to wait for two hours.", "had", "have", "has"],
        ["___ he have to wear a tie at work?", "Does", "Do", "Has"],
        ["The museum is free. You ___ pay.", "don't have to", "mustn't to", "have to"],
        ["Pilots have ___ English.", "to speak", "speak", "speaking"],
      ],
      picks: [
        ["She has to study tonight.", "She have to study tonight.", "She has study tonight."],
        ["I don't have to work today.", "I haven't to work today.", "I don't have work to today."],
        ["Did you have to pay?", "Did you had to pay?", "Had you to paid?"],
        ["Do we have to bring food?", "Have we bring food?", "Do we have bring food?"],
      ],
      extra: {
        text: "Dear Mum, camp is great! We don't have to get up before eight, and we don't have to make our beds. But everybody has to help in the kitchen once a week. Yesterday I had to peel two hundred potatoes! We have to swim in the lake every morning. It's very cold, but you don't have to stay in for long. I have to finish now, because it's dinner time. Guess what we're having? Potatoes. Love, Ben",
        questions: [
          ["When do they get up?", "At eight or later", "At six", "Before seven"],
          ["What did Ben have to do yesterday?", "Peel potatoes", "Make beds", "Wash dishes"],
          ["How is the lake?", "Cold", "Warm", "Dirty"],
        ],
        task: { en: "Write 3 things you have to do every week and 3 things you don't have to do.", ru: "Напишите 3 дела, которые вам нужно делать каждую неделю, и 3, которые необязательны.", uz: "Har hafta qilishingiz kerak bo‘lgan 3 ta va shart bo‘lmagan 3 ta ishni yozing." },
        model: "I have to clean my room. I have to help my father on Saturday. I have to learn twenty words. I don't have to cook. I don't have to wear a uniform. I don't have to work.",
      },
    },
    {
      slug: "should",
      title: "You should rest",
      goal: { en: "Give and ask for advice.", ru: "Дать совет и попросить его.", uz: "Maslahat berish va so‘rash." },
      rule: {
        en: [
          "should + verb = I think it is a good idea.\nYou should rest.",
          "shouldn't = I think it is a bad idea: You shouldn't eat so late.",
          "Ask: Should I call her? What should I do?\n\nIt is softer than must. Often we start with I think: I think you should go.",
        ],
        ru: [
          "should + глагол: «тебе стоит, следует».\nYou should rest. Тебе стоит отдохнуть.",
          "shouldn't: «не стоит».\nYou shouldn't eat so late. Не стоит есть так поздно.",
          "Просим совета: Should I call her? What should I do?\n\nShould мягче, чем must. Часто начинают с I think: I think you should go.",
        ],
        uz: [
          "should + fe’l: «...gan ma’qul».\nYou should rest. Dam olganing ma’qul.",
          "shouldn't: «...maganing ma’qul».\nYou shouldn't eat so late. Bunchalik kech yemaganing ma’qul.",
          "Maslahat so‘rash: Should I call her? What should I do?\n\nshould so‘zi must dan yumshoqroq. Ko‘pincha I think bilan boshlanadi: I think you should go.",
        ],
      },
      forms: [
        ["Good idea", "Bad idea", "Question"],
        ["You should drink water.", "You shouldn't drive tired.", "Should I wait?"],
        ["She should ask.", "She shouldn't worry.", "What should she say?"],
      ],
      examples: [
        ["You should see a doctor.", "Тебе стоит сходить к врачу.", "Shifokorga borganing ma’qul."],
        ["You shouldn't work so much.", "Не стоит так много работать.", "Bunchalik ko‘p ishlamaganing ma’qul."],
        ["What should I say?", "Что мне сказать?", "Nima desam bo‘ladi?"],
        ["I think we should wait.", "Думаю, нам стоит подождать.", "Menimcha, kutganimiz ma’qul."],
        ["He should learn to cook.", "Ему стоит научиться готовить.", "U ovqat pishirishni o‘rgangani ma’qul."],
      ],
      mistakes: [
        ["You should to sleep.", "You should sleep.", "После should нет to.", "should dan keyin to yo‘q."],
        ["He shoulds go.", "He should go.", "Should никогда не получает s.", "should hech qachon s olmaydi."],
      ],
      gaps: [
        ["You look ill. You ___ go home.", "should", "shouldn't", "should to"],
        ["You ___ eat so many sweets. It's bad for you.", "shouldn't", "should", "don't should"],
        ["He should ___ more.", "read", "reads", "to read"],
        ["___ I tell her the truth?", "Should", "Do should", "Am"],
        ["What ___ we do now?", "should", "should to", "are"],
        ["It's late. The children ___ be in bed.", "should", "shoulds", "shouldn't"],
        ["You shouldn't ___ on the phone when you drive.", "talk", "talking", "to talk"],
        ["I think you ___ say sorry. You were wrong.", "should", "shouldn't", "should be"],
      ],
      picks: [
        ["You should try this cake.", "You should to try this cake.", "You should trying this cake."],
        ["She shouldn't worry.", "She doesn't should worry.", "She shouldn't worries."],
        ["Should we buy it?", "Do we should buy it?", "We should to buy it?"],
        ["He should be more careful.", "He should is more careful.", "He shoulds be more careful."],
      ],
      extra: {
        text: "Dear Dr Smart, my neighbour plays the drums at night. What should I do? Sleepy in Leeds.\n\nDear Sleepy, first, you should talk to him. You shouldn't shout, because he won't hear you. You should smile and bring a cake. If that doesn't work, you should ask him to teach you. People usually stop when they have a bad student. And you should buy a trumpet, just in case. Dr Smart",
        questions: [
          ["What is the problem?", "A noisy neighbour", "A bad student", "A broken drum"],
          ["What should Sleepy do first?", "Talk to the neighbour", "Shout", "Buy a trumpet"],
          ["Why should Sleepy ask for lessons?", "The neighbour may stop playing.", "Drums are cheap.", "Music is healthy."],
        ],
        task: { en: "A friend wants to learn English fast. Write 6 pieces of advice.", ru: "Друг хочет быстро выучить английский. Напишите 6 советов.", uz: "Do‘stingiz ingliz tilini tez o‘rganmoqchi. 6 ta maslahat yozing." },
        model: "You should practise every day. You should listen to songs. You shouldn't be afraid of mistakes. You should talk to people. You should write new words in a notebook. You shouldn't learn a hundred words in one day.",
      },
    },
    {
      slug: "could-may-might",
      title: "Could you help me? It might rain",
      goal: { en: "Ask politely, and say that something is possible.", ru: "Вежливо попросить и сказать «возможно».", uz: "Muloyim so‘rash va «ehtimol» deyish." },
      rule: {
        en: [
          "could = past of can: I could swim when I was four.\nAlso a polite request: Could you help me, please?",
          "may / might + verb = maybe: It might rain. She may be at work.",
          "To ask for permission: May I come in? Can I sit here?\n\nNo to after these words, and no s.",
        ],
        ru: [
          "could это прошедшее от can: I could swim when I was four. Я умел плавать в четыре года.\n\nИ вежливая просьба: Could you help me, please? Не могли бы вы помочь?",
          "may / might + глагол: «может быть».\nIt might rain. Может, пойдёт дождь.\nShe may be at work. Возможно, она на работе.",
          "Просим разрешения: May I come in? Can I sit here? May звучит официальнее.\n\nПосле всех этих слов нет to, и s они не получают.\nMaybe одно слово и стоит в начале: Maybe she is at work.",
        ],
        uz: [
          "could so‘zi can ning o‘tgan zamoni: I could swim when I was four. To‘rt yoshimda suza olardim.\n\nMuloyim iltimos ham: Could you help me, please? Yordam bera olasizmi?",
          "may / might + fe’l: «ehtimol, balki».\nIt might rain. Balki yomg‘ir yog‘ar.\nShe may be at work. U ishda bo‘lishi mumkin.",
          "Ruxsat so‘rash: May I come in? Can I sit here? may rasmiyroq eshitiladi.\n\nBu so‘zlardan keyin to yo‘q, ular s ham olmaydi.\nmaybe bitta so‘z, gap boshida turadi: Maybe she is at work.",
        ],
      },
      forms: [
        ["Use", "Word", "Example"],
        ["ability in the past", "could", "I could read at five."],
        ["polite request", "could", "Could you open it?"],
        ["permission", "can / may", "May I ask a question?"],
        ["maybe", "may / might", "He might come."],
      ],
      examples: [
        ["Could you repeat that, please?", "Не могли бы вы повторить?", "Qaytara olasizmi, iltimos?"],
        ["I could read when I was five.", "Я умел читать в пять лет.", "Besh yoshimda o‘qiy olardim."],
        ["It might snow tonight.", "Ночью может пойти снег.", "Bugun kechasi qor yog‘ishi mumkin."],
        ["May I come in?", "Можно войти?", "Kirsam maylimi?"],
        ["She may be at the gym.", "Возможно, она в спортзале.", "U sport zalida bo‘lishi mumkin."],
      ],
      mistakes: [
        ["She maybe at home.", "She may be at home.", "Глагол пишется в два слова: may be.", "Fe’l ikki so‘z bilan yoziladi: may be."],
        ["I didn't could go.", "I couldn't go.", "Отрицание: couldn't, без did.", "Inkori couldn't, did kerak emas."],
      ],
      gaps: [
        ["___ you pass me the salt, please?", "Could", "May", "Might"],
        ["Take a coat. It ___ be cold later.", "might", "could to", "is"],
        ["My grandmother ___ speak three languages when she was young.", "could", "can", "may"],
        ["___ I use your phone, please?", "May", "Might be", "Would"],
        ["He isn't answering. He ___ be asleep.", "may", "may to", "mays"],
        ["She might ___ late.", "be", "is", "to be"],
        ["I ___ open the door yesterday. It was locked.", "couldn't", "can't", "mightn't"],
        ["We might ___ to the sea this summer. We aren't sure.", "go", "going", "to go"],
      ],
      picks: [
        ["Could you help me, please?", "Could you to help me, please?", "Do you could help me, please?"],
        ["It might rain.", "It might rains.", "It mights rain."],
        ["She may know the answer.", "She may knows the answer.", "She maybe know the answer."],
        ["I couldn't sleep last night.", "I didn't could sleep last night.", "I can't sleep last night."],
      ],
      extra: {
        text: "Woman: Excuse me, could you watch my bag for a minute?\nMan: Of course.\nWoman: Thank you. It might move a little. Don't worry.\nMan: Move? What's in it?\nWoman: My cat. She may be asleep, but she might wake up.\nMan: May I look?\nWoman: You could, but she might not like you. My husband could never touch her.\nMan: It's OK. I'm a vet. Oh, look! There isn't one cat in here. There are four!",
        questions: [
          ["What does the woman ask the man to do?", "Watch her bag", "Carry her bag", "Call a vet"],
          ["What is the man's job?", "He is a vet.", "He is a driver.", "He is a teacher."],
          ["What is the surprise?", "The cat has kittens.", "The bag is empty.", "The cat is asleep."],
        ],
        task: { en: "Write 3 polite requests and 3 sentences about what might happen tomorrow.", ru: "Напишите 3 вежливые просьбы и 3 предложения о том, что может случиться завтра.", uz: "3 ta muloyim iltimos va ertaga bo‘lishi mumkin bo‘lgan 3 ta narsa haqida yozing." },
        model: "Could you close the window, please? Could you speak more slowly? May I sit here? It might be windy tomorrow. My uncle may visit us. We might have a test.",
      },
    },
  ],
};
