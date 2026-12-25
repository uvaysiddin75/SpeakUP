/** Reading, listening and writing for each A1 lesson, keyed by lesson slug. */
export interface A1Extra {
  text: string;
  /** Question, right answer, wrong answers */
  questions: [question: string, right: string, ...wrong: string[]][];
  task: { en: string; ru: string; uz: string };
  model: string;
}

export const A1_EXTRA: Record<string, A1Extra> = {
  "am-is-are": {
    text: "Hello! I am Dilnoza. I am fifteen years old. I am from Samarkand. My father is a driver, and my mother is a nurse. My brothers are students. We are a happy family.",
    questions: [["Where is Dilnoza from?", "Samarkand", "Bukhara", "Tashkent"], ["What is her mother's job?", "She is a nurse.", "She is a driver.", "She is a teacher."], ["Who are students?", "Her brothers", "Her parents", "Her friends"]],
    task: { en: "Write 4 sentences about yourself and your family. Use am, is and are.", ru: "Напишите 4 предложения о себе и своей семье. Используйте am, is и are.", uz: "O‘zingiz va oilangiz haqida 4 ta gap yozing. am, is va are dan foydalaning." },
    model: "I am Aziz. I am sixteen years old. My mother is a doctor. My sisters are students.",
  },
  "am-not-is-not": {
    text: "This is my friend Tom. He isn't from Uzbekistan. He is from London. He isn't a student. He is a cook. Today he isn't at work, because it is Sunday. We aren't at home. We are in the park. It isn't cold, and we aren't hungry.",
    questions: [["Is Tom a student?", "No, he is a cook.", "Yes, he is.", "No, he is a driver."], ["Why isn't Tom at work?", "It is Sunday.", "He is ill.", "It is cold."], ["Where are they?", "In the park", "At home", "In London"]],
    task: { en: "Write 4 things that are not true about you.", ru: "Напишите 4 предложения о том, что к вам не относится.", uz: "Sizga to‘g‘ri kelmaydigan 4 ta narsani yozing." },
    model: "I'm not a doctor. I'm not from London. My house isn't big. My friends aren't here now.",
  },
  "are-you": {
    text: "Anna: Hello! Are you a new student?\nKarim: Yes, I am. My name is Karim.\nAnna: Nice to meet you. I'm Anna. Where are you from?\nKarim: I'm from Khiva. Is this room five?\nAnna: No, it isn't. This is room four. Room five is over there.\nKarim: Thank you!",
    questions: [["Is Karim a new student?", "Yes, he is.", "No, he isn't.", "He is a teacher."], ["Where is Karim from?", "Khiva", "Room five", "London"], ["What room are they in?", "Room four", "Room five", "Room six"]],
    task: { en: "Write 4 questions for a new classmate.", ru: "Напишите 4 вопроса новому однокласснику.", uz: "Yangi sinfdoshingizga 4 ta savol yozing." },
    model: "What is your name? Where are you from? How old are you? Are you a good football player?",
  },
  "my-your-his": {
    text: "This is a photo of my family. The tall man is my father. His name is Rustam. The woman next to him is my mother. Her name is Nodira. These are my grandparents. Their house is in a village. The dog is ours too. Its name is Rex.",
    questions: [["What is the father's name?", "Rustam", "Rex", "Nodira"], ["Whose house is in a village?", "The grandparents'", "The mother's", "The dog's"], ["Who is Rex?", "The dog", "The father", "The brother"]],
    task: { en: "Write 4 sentences about people you know and their things. Use my, his, her and their.", ru: "Напишите 4 предложения о знакомых людях и их вещах. Используйте my, his, her, their.", uz: "Tanishlaringiz va ularning narsalari haqida 4 ta gap yozing. my, his, her, their dan foydalaning." },
    model: "My phone is old. His car is white. Her name is Lola. Their garden is beautiful.",
  },
  "a-an": {
    text: "My uncle is an engineer. He has an office in the city. On his desk there is a computer, a lamp and an orange cup. In his bag there is an umbrella, a book and an apple. He is a busy man, but he is a kind person.",
    questions: [["What is the uncle's job?", "He is an engineer.", "He is an actor.", "He is a doctor."], ["What colour is the cup?", "Orange", "White", "Red"], ["What is in his bag?", "An umbrella, a book and an apple", "A computer and a lamp", "An orange cup"]],
    task: { en: "What is in your bag or on your desk? Write 4 sentences with a and an.", ru: "Что в вашей сумке или на столе? Напишите 4 предложения с a и an.", uz: "Sumkangizda yoki stolingizda nima bor? a va an bilan 4 ta gap yozing." },
    model: "I have a phone. I have an apple in my bag. There is a pen on my desk. It is a blue pen.",
  },
  "one-book-two-books": {
    text: "Our village is small. There are forty houses and two shops. Many families have gardens with apples and cherries. The children play in the street. Men and women work in the fields. In summer people from the city come here with their babies and dogs.",
    questions: [["How many houses are there?", "Forty", "Two", "Fourteen"], ["Where do the children play?", "In the street", "In the shops", "In the fields"], ["When do people from the city come?", "In summer", "In winter", "Every day"]],
    task: { en: "Describe your street or village. Use 5 plural words.", ru: "Опишите свою улицу или деревню. Используйте 5 слов во множественном числе.", uz: "Ko‘changiz yoki qishlog‘ingizni tasvirlang. Ko‘plikdagi 5 ta so‘z ishlating." },
    model: "My street is quiet. There are ten houses. Two families have dogs. Many children play here. There are three shops.",
  },
  "this-that": {
    text: "Seller: Good morning! These apples are very sweet.\nWoman: How much are they?\nSeller: They are ten thousand a kilo.\nWoman: And what are those red things over there?\nSeller: Those are pomegranates.\nWoman: One kilo of apples, please. Is this bag free?\nSeller: Yes, that bag is for you.",
    questions: [["Where are they?", "At a market", "At school", "At home"], ["What are the red things?", "Pomegranates", "Apples", "Bags"], ["What does the woman buy?", "A kilo of apples", "A kilo of pomegranates", "A red bag"]],
    task: { en: "Look around you. Write 4 sentences with this, that, these and those.", ru: "Посмотрите вокруг. Напишите 4 предложения с this, that, these и those.", uz: "Atrofingizga qarang. this, that, these va those bilan 4 ta gap yozing." },
    model: "This is my table. These books are new. That is our neighbour's car. Those trees are tall.",
  },
  "have-has": {
    text: "I have a big family. I have three sisters, but I don't have a brother. My sister Laylo has two children. She has a small flat in the city. My grandfather has a horse and ten sheep. He doesn't have a phone. He says, \"I have my horse. I don't have any problems!\"",
    questions: [["How many sisters does the writer have?", "Three", "Two", "Ten"], ["Who has a flat in the city?", "Laylo", "The grandfather", "The brother"], ["What doesn't the grandfather have?", "A phone", "A horse", "Sheep"]],
    task: { en: "Write 4 sentences: what do you have, and what don't you have?", ru: "Напишите 4 предложения: что у вас есть и чего нет?", uz: "4 ta gap yozing: sizda nima bor va nima yo‘q?" },
    model: "I have a bike. I have two brothers. I don't have a car. My brother has a guitar.",
  },
  "i-work": {
    text: "My parents and I live near the river. We get up at six. My parents work in a bakery, and they start early. I walk to school with my friends. After lessons we play volleyball. In the evening we eat together and talk. On Fridays my parents bring hot bread home.",
    questions: [["Where do the parents work?", "In a bakery", "In a school", "Near a bank"], ["What do the friends do after lessons?", "They play volleyball.", "They bake bread.", "They watch TV."], ["When do the parents bring hot bread?", "On Fridays", "Every morning", "On Mondays"]],
    task: { en: "Write 5 sentences about your usual day.", ru: "Напишите 5 предложений о своём обычном дне.", uz: "Odatiy kuningiz haqida 5 ta gap yozing." },
    model: "I get up at seven. I eat breakfast with my family. I go to school by bus. I do my homework in the evening. I go to bed at ten.",
  },
  "he-works": {
    text: "Doctor Karimov works in a small hospital. He gets up at five and drinks green tea. He walks to work. He helps many people every day. In the evening he watches football or reads. His wife teaches maths. She goes to school by bus. Their son studies in Tashkent and comes home every month.",
    questions: [["How does the doctor go to work?", "He walks.", "He drives.", "He goes by bus."], ["What does his wife teach?", "Maths", "English", "Football"], ["How often does the son come home?", "Every month", "Every day", "Every week"]],
    task: { en: "Write 5 sentences about the day of someone you know. Do not forget -s.", ru: "Напишите 5 предложений о дне знакомого человека. Не забудьте -s.", uz: "Tanishingizning kuni haqida 5 ta gap yozing. -s ni unutmang." },
    model: "My mother gets up at six. She makes breakfast. She works in a shop. She comes home at five. In the evening she watches a film.",
  },
  "dont-doesnt": {
    text: "My brother and I are very different. I like tea, but he doesn't like it. He drinks coffee. He goes to bed late, and I don't. I don't eat meat, but he eats it every day. He doesn't read books. I read every evening. But we don't argue. We are good friends.",
    questions: [["What does the brother drink?", "Coffee", "Tea", "Milk"], ["Who doesn't eat meat?", "The writer", "The brother", "Both of them"], ["Do they argue?", "No, they don't.", "Yes, they do.", "Every evening"]],
    task: { en: "Write 4 things that you or your friend don't do.", ru: "Напишите 4 вещи, которых вы или ваш друг не делаете.", uz: "Siz yoki do‘stingiz qilmaydigan 4 ta narsani yozing." },
    model: "I don't smoke. I don't like fish. My friend doesn't play football. He doesn't get up early.",
  },
  "do-you-does-he": {
    text: "Reporter: Do you like your job, Malika?\nMalika: Yes, I do. I drive a bus.\nReporter: What time do you start?\nMalika: At five in the morning.\nReporter: Does your husband drive a bus too?\nMalika: No, he doesn't. He cooks in a restaurant.\nReporter: Do you eat at his restaurant?\nMalika: Yes, every Sunday!",
    questions: [["What does Malika do?", "She drives a bus.", "She cooks.", "She is a reporter."], ["What time does she start?", "At five", "At seven", "At nine"], ["When does she eat at the restaurant?", "Every Sunday", "Every morning", "Never"]],
    task: { en: "Write 5 questions for a famous person.", ru: "Напишите 5 вопросов известному человеку.", uz: "Mashhur odamga 5 ta savol yozing." },
    model: "Where do you live? Do you like your job? What time do you get up? Does your family travel with you? What do you eat for breakfast?",
  },
  "there-is": {
    text: "Welcome to our hotel! There are twenty rooms. In every room there is a bed, a table and a TV. There isn't a swimming pool, but there is a beautiful garden. There are two restaurants near the hotel. There aren't any shops in this street, but there is a market ten minutes away.",
    questions: [["How many rooms are there?", "Twenty", "Two", "Ten"], ["Is there a swimming pool?", "No, there isn't.", "Yes, there is.", "There are two."], ["What is ten minutes away?", "A market", "A garden", "A restaurant"]],
    task: { en: "Describe your room. Write 5 sentences with there is and there are.", ru: "Опишите свою комнату. Напишите 5 предложений с there is и there are.", uz: "Xonangizni tasvirlang. there is va there are bilan 5 ta gap yozing." },
    model: "There is a bed in my room. There are two windows. There is a lamp on the table. There are many books. There isn't a TV.",
  },
  "in-on-under": {
    text: "Mum: Where are my glasses?\nSon: Are they on the table?\nMum: No, they aren't. And they aren't in my bag.\nSon: Look under the newspaper.\nMum: No. There is only a pen under it.\nSon: What about next to the TV?\nMum: No, they aren't there.\nSon: Mum! They are on your head!",
    questions: [["What does Mum want to find?", "Her glasses", "Her bag", "Her pen"], ["What is under the newspaper?", "A pen", "The glasses", "A phone"], ["Where are the glasses?", "On her head", "On the table", "Next to the TV"]],
    task: { en: "Where are your things now? Write 5 sentences with in, on, under and next to.", ru: "Где сейчас ваши вещи? Напишите 5 предложений с in, on, under, next to.", uz: "Narsalaringiz hozir qayerda? in, on, under, next to bilan 5 ta gap yozing." },
    model: "My phone is on the table. My books are in my bag. My shoes are under the chair. The lamp is next to the bed. I am at home.",
  },
  "at-on-in-time": {
    text: "Dear Jasur, my birthday party is on Saturday, 14 June. It starts at five o'clock in the afternoon. In June it is hot, so we will eat in the garden in the evening. At night there is music! Please call me on Thursday. Your friend, Sam",
    questions: [["When is the party?", "On Saturday", "On Thursday", "On Sunday"], ["What time does it start?", "At five", "At four", "At night"], ["When must Jasur call?", "On Thursday", "In the morning", "On Saturday"]],
    task: { en: "Write an invitation. Say the day, the date and the time.", ru: "Напишите приглашение. Укажите день, дату и время.", uz: "Taklifnoma yozing. Kun, sana va vaqtni ayting." },
    model: "Dear Anna, my party is on Friday, 10 May. It starts at six o'clock in the evening. Please come! Your friend, Ali",
  },
  "always-never": {
    text: "Grandfather is ninety, and he is never ill. He always gets up at five. He usually walks for an hour. He often works in his garden. He sometimes eats meat, but he never eats sweets. In the evening he always tells us stories. We are never bored with him.",
    questions: [["How old is Grandfather?", "Ninety", "Nineteen", "Fifty"], ["What does he never eat?", "Sweets", "Meat", "Bread"], ["What does he always do in the evening?", "He tells stories.", "He walks.", "He works in the garden."]],
    task: { en: "Write 5 sentences about your habits. Use always, usually, often, sometimes and never.", ru: "Напишите 5 предложений о своих привычках. Используйте always, usually, often, sometimes, never.", uz: "Odatlaringiz haqida 5 ta gap yozing. always, usually, often, sometimes, never dan foydalaning." },
    model: "I always brush my teeth. I usually walk to school. I often help my mother. I sometimes play chess. I never smoke.",
  },
  "can": {
    text: "Our school has a talent day today. Bobur can play the guitar. Sevara can't sing, but she can dance very well. Timur can speak four languages. My little sister can't read, but she can draw. I can't dance or sing. I can cook, so I make lunch for everybody!",
    questions: [["What can Sevara do?", "Dance", "Sing", "Draw"], ["How many languages can Timur speak?", "Four", "Two", "Five"], ["What does the writer do for everybody?", "Makes lunch", "Plays the guitar", "Sings"]],
    task: { en: "Write 3 things you can do and 2 things you can't do.", ru: "Напишите 3 вещи, которые вы умеете, и 2, которые не умеете.", uz: "Qila oladigan 3 ta va qila olmaydigan 2 ta narsani yozing." },
    model: "I can swim. I can cook soup. I can speak Russian. I can't drive. I can't play the piano.",
  },
  "i-am-reading": {
    text: "Hi, Grandma! I am writing to you from the train. It is raining, but we are having fun. Dad is sleeping. Mum is reading a magazine. My brother is eating again! Two girls are playing cards near us. The train is going very fast. We are coming to you. See you soon!",
    questions: [["Where is the writer?", "On a train", "At Grandma's house", "At school"], ["What is Dad doing?", "He is sleeping.", "He is reading.", "He is eating."], ["What are the two girls doing?", "Playing cards", "Reading a magazine", "Writing"]],
    task: { en: "What is happening around you now? Write 5 sentences.", ru: "Что сейчас происходит вокруг вас? Напишите 5 предложений.", uz: "Hozir atrofingizda nima bo‘lyapti? 5 ta gap yozing." },
    model: "I am sitting at my desk. My mother is cooking. My brothers are playing. It is snowing. I am learning English.",
  },
  "some-any": {
    text: "Wife: Let's make plov. Do we have any rice?\nHusband: Yes, we have some rice and some carrots.\nWife: Is there any meat?\nHusband: No, there isn't any meat. And we don't have any onions.\nWife: Please go to the shop. Buy some meat and some onions.\nHusband: OK. Would you like some fruit too?\nWife: Yes, please. Some grapes!",
    questions: [["What do they want to make?", "Plov", "Soup", "A cake"], ["What don't they have?", "Meat and onions", "Rice and carrots", "Rice and meat"], ["What fruit does the wife want?", "Grapes", "Apples", "Carrots"]],
    task: { en: "What food is there in your kitchen? Write 5 sentences with some and any.", ru: "Какая еда есть у вас на кухне? Напишите 5 предложений с some и any.", uz: "Oshxonangizda qanday ovqat bor? some va any bilan 5 ta gap yozing." },
    model: "There is some bread. We have some eggs. There isn't any milk. We don't have any apples. There is some tea.",
  },
  "was-were": {
    text: "Last summer we were in Bukhara. It was very hot, but the city was beautiful. The old buildings were wonderful. Our hotel wasn't big, but the people were kind. My sister was ill for one day. My parents weren't tired at all! We were there for five days, and I was very happy.",
    questions: [["Where were they last summer?", "In Bukhara", "In Khiva", "At home"], ["Was the hotel big?", "No, it wasn't.", "Yes, it was.", "They weren't in a hotel."], ["Who was ill?", "The sister", "The writer", "The parents"]],
    task: { en: "Where were you last weekend? What was it like? Write 5 sentences.", ru: "Где вы были в прошлые выходные? Как там было? Напишите 5 предложений.", uz: "O‘tgan dam olish kunlari qayerda edingiz? U yer qanday edi? 5 ta gap yozing." },
    model: "Last Saturday I was at my friend's house. His parents were at home. The food was good. We weren't bored. It was a nice day.",
  },
};
