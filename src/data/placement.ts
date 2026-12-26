/**
 * Placement test: 8 questions per level, 6 of them are asked.
 * [question, right answer, three wrong answers]. "¶" puts a short text before the question.
 */
type Question = readonly [question: string, right: string, ...wrong: [string, string, string]];

export const PLACEMENT: Record<string, readonly Question[]> = {
  a1: [
    ["My sister ___ a doctor.", "is", "are", "am", "be"],
    ["___ you like coffee?", "Do", "Are", "Does", "Is"],
    ["There ___ two chairs in the room.", "are", "is", "be", "has"],
    ["He ___ to school by bus every day.", "goes", "go", "going", "is go"],
    ["I can't find ___ keys. I need them!", "my", "me", "mine", "I"],
    ["The shop opens ___ nine o'clock.", "at", "on", "in", "to"],
    ["\"How old are you?\" \"___\"", "I'm sixteen.", "I have sixteen.", "I'm fine.", "Sixteen o'clock."],
    ["Ali has a small flat near the park. He lives there with his cat.¶Who lives with Ali?", "a cat", "his sister", "a friend", "nobody"],
  ],
  a2: [
    ["We ___ a great film last night.", "saw", "see", "have seen", "seen"],
    ["This bag is ___ than that one.", "cheaper", "cheap", "more cheap", "cheapest"],
    ["Look at those clouds! It ___ rain.", "is going to", "goes to", "will to", "going"],
    ["I was ___ dinner when you called.", "cooking", "cook", "cooked", "to cook"],
    ["You ___ smoke here. It's forbidden.", "mustn't", "don't have to", "needn't", "haven't"],
    ["How ___ sugar do you take in your tea?", "much", "many", "few", "lot"],
    ["She enjoys ___ old photos.", "looking at", "to look at", "look at", "looks at"],
    ["The museum is closed on Mondays. On other days it is free after five.¶When can you visit without paying?", "Tuesday evening", "Monday evening", "Tuesday morning", "never"],
  ],
  b1: [
    ["I ___ here since 2019.", "have lived", "live", "lived", "am living"],
    ["If I ___ more time, I would learn Japanese.", "had", "have", "will have", "would have"],
    ["The bridge ___ in 1905.", "was built", "built", "has built", "is built"],
    ["She asked me where ___.", "I lived", "did I live", "do I live", "I do live"],
    ["He ___ play the piano, but he stopped years ago.", "used to", "is used to", "use to", "was used"],
    ["That's the man ___ car was stolen.", "whose", "who", "which", "whom"],
    ["I'm looking forward to ___ you.", "seeing", "see", "saw", "be seeing"],
    ["Nora turned the job down. The money was good, but she would never have seen her children.¶Why did Nora say no?", "Because of her family", "Because of the pay", "Because she wasn't invited", "Because the job was boring"],
  ],
  b2: [
    ["If you had told me, I ___ you.", "would have helped", "would help", "had helped", "will have helped"],
    ["By next June she ___ from university.", "will have graduated", "will graduate since", "has graduated", "graduates already"],
    ["I wish I ___ so much yesterday.", "hadn't eaten", "didn't eat", "wouldn't eat", "haven't eaten"],
    ["He is said ___ a fortune in the 1990s.", "to have made", "that he made", "to making", "having made"],
    ["You ___ have locked the door; the key is still inside.", "can't", "mustn't", "shouldn't to", "don't"],
    ["I'd rather you ___ anyone about this.", "didn't tell", "don't tell", "not tell", "won't tell"],
    ["The meeting was ___ because the director was ill.", "called off", "put up", "taken after", "given in"],
    ["The new law was meant to cut traffic. If anything, the streets have become more crowded.¶What does the writer say about the law?", "It has not worked.", "It has worked well.", "It has not started yet.", "It was not needed."],
  ],
  c1: [
    ["Not until the lights came on ___ how late it was.", "did we realise", "we realised", "we did realise", "had we realise"],
    ["___ known about the strike, we would have gone by car.", "Had we", "If we", "Have we", "Should we have"],
    ["The committee recommended that the plan ___ postponed.", "be", "is", "was being", "will be"],
    ["___ all the money he earns, he is always in debt.", "For", "Despite of", "Although", "However"],
    ["It's high time you ___ looking for a job.", "started", "start", "have started", "will start"],
    ["His explanation was far ___ convincing.", "from", "of", "to", "off"],
    ["The results should be treated with ___.", "caution", "caring", "alarmed", "precaution of"],
    ["\"I'm sure he did his best,\" she said, putting the report in the bin.¶What does she think of the report?", "It is worthless.", "It is excellent.", "It is unfinished but promising.", "She has no opinion."],
  ],
  c2: [
    ["___ as it may seem, nobody had checked the date.", "Strange", "Strangely", "However strange", "As strange"],
    ["He spoke in a whisper lest he ___ the child.", "wake", "woke", "doesn't wake", "will wake"],
    ["She was not ___ angry as disappointed.", "so much", "as much", "too much", "that much of"],
    ["I read the instructions twice and was none the ___.", "wiser", "wise", "wisest", "better known"],
    ["He may be brilliant. Be that ___ it may, he can't be trusted.", "as", "so", "how", "what"],
    ["Weather ___, the ceremony will be held in the garden.", "permitting", "permits", "permitted it", "is permitting"],
    ["It was a success, ___ a modest one.", "albeit", "despite", "even", "however much"],
    ["The review called the novel \"competent\", which, coming from her, was a funeral.¶What did the reviewer think?", "It was a disappointment.", "It was a masterpiece.", "It was about death.", "It was well researched."],
  ],
};

export const PLACEMENT_LEVELS = Object.keys(PLACEMENT);
export const QUESTIONS_PER_LEVEL = 6;
export const RIGHT_TO_PASS = 4;
