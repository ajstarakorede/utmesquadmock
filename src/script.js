// Data Structures
const subjects = [
  { id: "english", name: "English Language", questions: 60, color: "blue" },
  { id: "math", name: "Mathematics", questions: 40, color: "red" },
  { id: "physics", name: "Physics", questions: 40, color: "purple" },
  { id: "chemistry", name: "Chemistry", questions: 40, color: "green" },
  { id: "biology", name: "Biology", questions: 40, color: "teal" },
  { id: "commerce", name: "Commerce", questions: 40, color: "orange" },
  { id: "economics", name: "Economics", questions: 40, color: "indigo" },
  {
    id: "accounting",
    name: "Financial Accounting",
    questions: 40,
    color: "pink",
  },
  { id: "government", name: "Government", questions: 40, color: "cyan" },
  { id: "literature", name: "Literature", questions: 40, color: "amber" },
  { id: "crs", name: "CRS/IRS", questions: 40, color: "emerald" },
];

// Sample Question Banks
const questionBanks = {
  english: [
    {
      q: "Choose the word that best completes the sentence: The committee's decision was _______ by all members.",
      options: [
        "A. unanimity",
        "B. unanimous",
        "C. unanimously",
        "D. unanimousness",
      ],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Identify the figure of speech: 'The wind whispered through the trees.'",
      options: [
        "A. Simile",
        "B. Metaphor",
        "C. Personification",
        "D. Hyperbole",
      ],
      ans: 2,
      topic: "Literary Devices",
    },
    {
      q: "Choose the word that best completes the sentence: The committee's decision was _______ by all members.",
      options: [
        "A. unanimity",
        "B. unanimous",
        "C. unanimously",
        "D. unanimousness",
      ],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Select the option nearest in meaning to 'PUSILLANIMOUS':",
      options: ["A. courageous", "B. cowardly", "C. generous", "D. stingy"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Choose the word opposite in meaning to 'EBULLIENT':",
      options: ["A. exuberant", "B. despondent", "C. cheerful", "D. lively"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "The idiom 'to kick the bucket' means:",
      options: [
        "A. to start a new project",
        "B. to die",
        "C. to give up",
        "D. to succeed",
      ],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Select the correctly spelled word:",
      options: [
        "A. accommodate",
        "B. accomodate",
        "C. acommodate",
        "D. accomodete",
      ],
      ans: 0,
      topic: "Lexis and Structure",
    },
    {
      q: "Choose the option that best replaces the underlined phrase: The manager 'called off' the meeting.",
      options: ["A. postponed", "B. cancelled", "C. convened", "D. attended"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "The word 'MULTIFARIOUS' means:",
      options: ["A. limited", "B. diverse", "C. simple", "D. unified"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Select the antonym of 'STRINGENT':",
      options: ["A. strict", "B. lenient", "C. rigid", "D. severe"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Choose the word that best completes the gap: The _______ of the evidence convinced the jury.",
      options: ["A. veracity", "B. voracity", "C. verbosity", "D. vicissitude"],
      ans: 0,
      topic: "Lexis and Structure",
    },
    {
      q: "The expression 'to burn the midnight oil' means:",
      options: [
        "A. to waste time",
        "B. to study or work late",
        "C. to start a fire",
        "D. to sleep early",
      ],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Select the word nearest in meaning to 'OBSEQUIOUS':",
      options: ["A. defiant", "B. servile", "C. independent", "D. arrogant"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Choose the option opposite in meaning to 'PROLIFIC':",
      options: ["A. productive", "B. barren", "C. fertile", "D. creative"],
      ans: 1,
      topic: "Lexis and Structure",
    },
    {
      q: "Choose the correct spelling:",
      options: [
        "A. accommodate",
        "B. accomodate",
        "C. acommodate",
        "D. accomoddate",
      ],
      ans: 0,
      topic: "Spelling",
    },
    {
      q: "Select the correct sentence: Neither the boys nor their father _______ coming.",
      options: ["A. are", "B. were", "C. is", "D. have been"],
      ans: 2,
      topic: "Grammar",
    },
    {
      q: "Choose the appropriate conjunction: Scarcely had the rain started _______ the roof leaked.",
      options: ["A. than", "B. when", "C. before", "D. as"],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Identify the grammatical function of the underlined word: 'The book THAT I BOUGHT is interesting.'",
      options: [
        "A. Adverbial clause",
        "B. Adjectival clause",
        "C. Noun clause",
        "D. Main clause",
      ],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Choose the correct form: If I _______ you, I would accept the offer.",
      options: ["A. am", "B. was", "C. were", "D. be"],
      ans: 2,
      topic: "Grammar",
    },
    {
      q: "Select the error in: 'The team are playing their best match.'",
      options: ["A. team", "B. are", "C. their", "D. No error"],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Choose the correct reported speech: She said, 'I have finished my work.'",
      options: [
        "A. She said that she has finished her work.",
        "B. She said that she had finished her work.",
        "C. She said that she finished her work.",
        "D. She said that she have finished her work.",
      ],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Select the appropriate preposition: The lecture was devoid _______ substance.",
      options: ["A. from", "B. of", "C. with", "D. by"],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Choose the correct article: He is _______ honest man.",
      options: ["A. a", "B. an", "C. the", "D. no article"],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Identify the sentence type: 'Although he was tired, he continued working.'",
      options: [
        "A. Simple",
        "B. Compound",
        "C. Complex",
        "D. Compound-complex",
      ],
      ans: 2,
      topic: "Grammar",
    },
    {
      q: "Select the correct pronoun: Between you and _______, this is wrong.",
      options: ["A. I", "B. me", "C. we", "D. us"],
      ans: 1,
      topic: "Grammar",
    },
    {
      q: "Select the word with the stress on the second syllable:",
      options: [
        "A. PHOtograph",
        "B. phoTOgraphy",
        "C. photoGRAphic",
        "D. PHOtographer",
      ],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Choose the word with a different vowel sound:",
      options: ["A. heard", "B. word", "C. bird", "D. beard"],
      ans: 3,
      topic: "Oral English",
    },
    {
      q: "Identify the correct stress pattern for 'COMMUNICATION':",
      options: [
        "A. com-mu-ni-CA-tion",
        "B. com-MU-ni-ca-tion",
        "C. COM-mu-ni-ca-tion",
        "D. com-mu-NI-ca-tion",
      ],
      ans: 3,
      topic: "Oral English",
    },
    {
      q: "Choose the word with /θ/ sound:",
      options: ["A. this", "B. thin", "C. then", "D. they"],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Identify the diphthong in 'HOUSE':",
      options: ["A. /aʊ/", "B. /oʊ/", "C. /aɪ/", "D. /eɪ/"],
      ans: 0,
      topic: "Oral English",
    },
    {
      q: "Select the word with silent 'h':",
      options: ["A. hotel", "B. honest", "C. house", "D. happy"],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Choose the rising tone context:",
      options: [
        "A. Statement",
        "B. Wh-question",
        "C. Yes/No question",
        "D. Command",
      ],
      ans: 2,
      topic: "Oral English",
    },
    {
      q: "Select the word with schwa sound /ə/:",
      options: ["A. CAT", "B. SOFA", "C. DOG", "D. BED"],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Identify the stress pattern: e-LEC-tric-i-ty",
      options: [
        "A. First syllable",
        "B. Second syllable",
        "C. Third syllable",
        "D. Fourth syllable",
      ],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Select where the stress falls in 'PHOTOGRAPH' (noun):",
      options: [
        "A. PHO-to-graph",
        "B. pho-TO-graph",
        "C. pho-to-GRAPH",
        "D. PHO-to-GRAPH",
      ],
      ans: 0,
      topic: "Oral English",
    },
    {
      q: "Choose the word with stress on the first syllable:",
      options: ["A. a-BOVE", "B. AN-i-mal", "C. a-LIVE", "D. be-COME"],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Identify the correct stress for 'DE-MO-CRA-CY':",
      options: [
        "A. DE-mo-cra-cy",
        "B. de-MO-cra-cy",
        "C. de-mo-CRA-cy",
        "D. de-mo-cra-CY",
      ],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "The phrase 'the tip of the iceberg' in a passage suggests:",
      options: [
        "A. a small visible part of a larger problem",
        "B. a cold environment",
        "C. a successful venture",
        "D. a dangerous situation",
      ],
      ans: 0,
      topic: "Comprehension",
    },
    {
      q: "When an author uses 'however' in a passage, it signals:",
      options: ["A. addition", "B. contrast", "C. conclusion", "D. emphasis"],
      ans: 1,
      topic: "Comprehension",
    },
    {
      q: "The tone of a passage describing a tragic event is likely to be:",
      options: [
        "A. humorous",
        "B. elegiac",
        "C. celebratory",
        "D. indifferent",
      ],
      ans: 1,
      topic: "Comprehension",
    },
    {
      q: "To infer from a passage means to:",
      options: [
        "A. quote directly",
        "B. read between the lines",
        "C. summarize",
        "D. paraphrase",
      ],
      ans: 1,
      topic: "Comprehension",
    },
    {
      q: "In summary writing, the first step is to:",
      options: [
        "A. write the summary",
        "B. read and understand the passage",
        "C. count the words",
        "D. identify the title",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "A good summary should be approximately _______ of the original length.",
      options: [
        "A. one-quarter to one-third",
        "B. half",
        "C. three-quarters",
        "D. equal",
      ],
      ans: 0,
      topic: "Summary",
    },
    {
      q: "When summarizing, you should avoid:",
      options: [
        "A. main points",
        "B. examples and illustrations",
        "C. key arguments",
        "D. the conclusion",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "In summary writing, direct speech should be converted to:",
      options: [
        "A. indirect speech",
        "B. questions",
        "C. commands",
        "D. exclamations",
      ],
      ans: 0,
      topic: "Summary",
    },
    {
      q: "The language of a summary should be:",
      options: [
        "A. flowery and poetic",
        "B. concise and clear",
        "C. technical only",
        "D. informal",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "A summary must maintain the _______ of the original passage.",
      options: ["A. word count", "B. tense", "C. main ideas", "D. examples"],
      ans: 2,
      topic: "Summary",
    },
    {
      q: "When counting words in a summary, _______ are usually excluded.",
      options: [
        "A. nouns",
        "B. articles and prepositions",
        "C. verbs",
        "D. adjectives",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "In summary writing, you should not:",
      options: [
        "A. use your own words",
        "B. copy sentences directly",
        "C. identify main points",
        "D. check word count",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "The concluding sentence of a summary should:",
      options: [
        "A. introduce new ideas",
        "B. reinforce the main point",
        "C. ask questions",
        "D. give examples",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "The best title for a summary should be:",
      options: [
        "A. long and detailed",
        "B. brief and relevant",
        "C. a question",
        "D. a quote",
      ],
      ans: 1,
      topic: "Summary",
    },
    {
      q: "The main idea of a paragraph is usually found in the:",
      options: [
        "A. middle",
        "B. topic sentence",
        "C. last sentence only",
        "D. examples",
      ],
      ans: 1,
      topic: "Comprehension",
    },
    {
      q: "A passage with chronological organization presents information:",
      options: [
        "A. by importance",
        "B. by time sequence",
        "C. by comparison",
        "D. by cause and effect",
      ],
      ans: 1,
      topic: "Comprehension",
    },
    {
      q: "An author's attitude of skepticism means they are:",
      options: [
        "A. supportive",
        "B. doubtful",
        "C. enthusiastic",
        "D. neutral",
      ],
      ans: 1,
      topic: "Comprehension",
    },
    {
      q: "The word 'ubiquitous' in a context about technology suggests:",
      options: ["A. rare", "B. expensive", "C. everywhere", "D. outdated"],
      ans: 2,
      topic: "Comprehension",
    },
    {
      q: "A passage comparing two systems uses _______ organization.",
      options: [
        "A. chronological",
        "B. spatial",
        "C. compare and contrast",
        "D. cause and effect",
      ],
      ans: 2,
      topic: "Comprehension",
    },
    {
      q: "Select the minimal pair:",
      options: ["A. ship/sheep", "B. cat/cut", "C. both A and B", "D. pen/pin"],
      ans: 2,
      topic: "Oral English",
    },
    {
      q: "Choose the word with /ʒ/ sound:",
      options: ["A. vision", "B. ship", "C. church", "D. thin"],
      ans: 0,
      topic: "Oral English",
    },
    {
      q: "Identify the number of syllables in 'EXTRAORDINARY':",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Select the correct intonation for: 'You are coming, aren't you?'",
      options: [
        "A. Falling",
        "B. Rising",
        "C. Falling-rising",
        "D. Rising-falling",
      ],
      ans: 1,
      topic: "Oral English",
    },
    {
      q: "Choose the correct verb form: The news _______ shocking.",
      options: ["A. are", "B. were", "C. is", "D. have been"],
      ans: 2,
      topic: "Grammar",
    },
    {
      q: "Select the correct question tag: She rarely comes early, _______?",
      options: ["A. does she", "B. doesn't she", "C. is she", "D. isn't she"],
      ans: 0,
      topic: "Grammar",
    },
    {
      q: "What is the antonym of 'benevolent'?",
      options: ["A. Kind", "B. Malevolent", "C. Generous", "D. Friendly"],
      ans: 1,
      topic: "Antonyms",
    },
    {
      q: "Select the correctly punctuated sentence:",
      options: [
        "A. However we tried, we couldnt succeed.",
        "B. However, we tried we couldn't succeed.",
        "C. However, we tried, we couldn't succeed.",
        "D. However we tried we couldnt succeed.",
      ],
      ans: 2,
      topic: "Punctuation",
    },
    {
      q: "The expression 'burn the midnight oil' means:",
      options: [
        "A. To waste time",
        "B. To study late into the night",
        "C. To start a fire",
        "D. To sleep early",
      ],
      ans: 1,
      topic: "Idioms",
    },
    {
      q: "Choose the correct tense: By next year, I _______ my degree.",
      options: [
        "A. will complete",
        "B. will have completed",
        "C. would complete",
        "D. have completed",
      ],
      ans: 1,
      topic: "Tenses",
    },
    {
      q: "Which word is a noun?",
      options: ["A. Quickly", "B. Beautiful", "C. Happiness", "D. Run"],
      ans: 2,
      topic: "Parts of Speech",
    },
    {
      q: "In 'Lekki Headmaster', what is the main setting of the novel?",
      options: [
        "A. A university campus",
        "B. A public secondary school in Lekki",
        "C. A private hospital",
        "D. A government office",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "Who is the protagonist of 'Lekki Headmaster'?",
      options: [
        "A. A student",
        "B. The headmaster of the school",
        "C. A parent",
        "D. A politician",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "What is the central conflict in 'Lekki Headmaster'?",
      options: [
        "A. Love triangle",
        "B. Challenges of administering a public school",
        "C. War",
        "D. Religious crisis",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "In 'Lekki Headmaster', what does the headmaster struggle with most?",
      options: [
        "A. Teaching mathematics",
        "B. Inadequate funding and resources",
        "C. Learning French",
        "D. Sports coaching",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "What theme is prominent in 'Lekki Headmaster'?",
      options: [
        "A. Space exploration",
        "B. Dedication to duty despite challenges",
        "C. Magic and wizardry",
        "D. Foreign travel",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "How does the headmaster in 'Lekki Headmaster' handle disciplinary issues?",
      options: [
        "A. He ignores them",
        "B. He applies wisdom and fairness",
        "C. He expels all students",
        "D. He calls the police",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "What does 'Lekki Headmaster' reveal about the Nigerian education system?",
      options: [
        "A. It is perfect",
        "B. It faces infrastructural and administrative challenges",
        "C. It is the best in Africa",
        "D. It has no teachers",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "In 'Lekki Headmaster', what is the headmaster's attitude toward his job?",
      options: [
        "A. Lazy",
        "B. Committed and passionate",
        "C. Corrupt",
        "D. Indifferent",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "What type of character is the headmaster in 'Lekki Headmaster'?",
      options: [
        "A. Flat character",
        "B. Round/dynamic character",
        "C. Static villain",
        "D. Comic relief",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
    {
      q: "The novel 'Lekki Headmaster' teaches that:",
      options: [
        "A. Education is not important",
        "B. Perseverance and integrity lead to success",
        "C. Students should drop out",
        "D. Teachers should be feared",
      ],
      ans: 1,
      topic: "Lekki Headmaster",
    },
  ],
  math: [
    {
      q: "If log₂(x) = 5, what is the value of x?",
      options: ["A. 10", "B. 25", "C. 32", "D. 64"],
      ans: 2,
      topic: "Logarithms",
    },
    {
      q: "Solve for x: 3x + 7 = 22",
      options: ["A. 3", "B. 5", "C. 7", "D. 9"],
      ans: 1,
      topic: "Algebra",
    },
    {
      q: "What is the derivative of x³ with respect to x?",
      options: ["A. 3x²", "B. x²", "C. 3x", "D. x³"],
      ans: 0,
      topic: "Calculus",
    },
    {
      q: "If log₂(x² - 4x + 19) = 4, find the value of x.",
      options: ["A. 5 or -1", "B. 7 or -3", "C. 3 or -1", "D. 5 or 3"],
      ans: 0,
      topic: "Algebra",
    },
    {
      q: "Simplify: (x² - 9)/(x² + 6x + 9) ÷ (x - 3)/(x + 3)",
      options: ["A. 1", "B. (x+3)/(x-3)", "C. (x-3)/(x+3)", "D. x+3"],
      ans: 0,
      topic: "Algebra",
    },
    {
      q: "If α and β are roots of 2x² - 5x + 3 = 0, find α² + β².",
      options: ["A. 13/4", "B. 25/4", "C. 19/4", "D. 7/2"],
      ans: 0,
      topic: "Algebra",
    },
    {
      q: "Solve for x: 3^(2x) - 10(3^x) + 9 = 0",
      options: ["A. 0 or 2", "B. 1 or 2", "C. 0 or 1", "D. 2 or 3"],
      ans: 0,
      topic: "Algebra",
    },
    {
      q: "If f(x) = 2x² - 3x + 5, find f(x+2) - f(x).",
      options: ["A. 8x + 7", "B. 4x + 3", "C. 8x + 3", "D. 4x + 7"],
      ans: 0,
      topic: "Algebra",
    },
    {
      q: "Find the remainder when x³ - 2x² + 3x - 4 is divided by (x - 2).",
      options: ["A. 2", "B. 4", "C. 6", "D. 8"],
      ans: 2,
      topic: "Algebra",
    },
    {
      q: "If x - 1/x = 3, find x² + 1/x².",
      options: ["A. 9", "B. 11", "C. 7", "D. 5"],
      ans: 1,
      topic: "Algebra",
    },
    {
      q: "Differentiate y = (3x + 2)⁵ with respect to x.",
      options: ["A. 5(3x+2)⁴", "B. 15(3x+2)⁴", "C. 3(3x+2)⁴", "D. 15(3x+2)⁵"],
      ans: 1,
      topic: "Calculus",
    },
    {
      q: "Find the gradient of the curve y = x³ - 3x² + 2 at x = 2.",
      options: ["A. 0", "B. 6", "C. 12", "D. 2"],
      ans: 0,
      topic: "Calculus",
    },
    {
      q: "Integrate ∫(4x³ - 6x² + 2x)dx.",
      options: [
        "A. x⁴ - 2x³ + x² + c",
        "B. 12x² - 12x + 2 + c",
        "C. x⁴ - 3x³ + x² + c",
        "D. 4x⁴ - 6x³ + 2x² + c",
      ],
      ans: 0,
      topic: "Calculus",
    },
    {
      q: "Find the maximum value of y = 2x - x².",
      options: ["A. 1", "B. 2", "C. 0", "D. -1"],
      ans: 0,
      topic: "Calculus",
    },
    {
      q: "Evaluate ∫₂⁴ (3x² - 2x)dx.",
      options: ["A. 48", "B. 44", "C. 52", "D. 40"],
      ans: 0,
      topic: "Calculus",
    },
    {
      q: "If sin θ = 3/5 and θ is acute, find tan θ.",
      options: ["A. 3/4", "B. 4/3", "C. 5/3", "D. 3/5"],
      ans: 0,
      topic: "Trigonometry",
    },
    {
      q: "Solve for θ: 2sin²θ - 3sinθ + 1 = 0, where 0° ≤ θ ≤ 360°.",
      options: [
        "A. 30°, 150°",
        "B. 30°, 90°, 150°",
        "C. 90° only",
        "D. 30° only",
      ],
      ans: 1,
      topic: "Trigonometry",
    },
    {
      q: "Simplify: (1 + tan²θ)/(1 + cot²θ).",
      options: ["A. tan²θ", "B. cot²θ", "C. 1", "D. sin²θ"],
      ans: 0,
      topic: "Trigonometry",
    },
    {
      q: "Find the value of cos 75°.",
      options: [
        "A. (√6 - √2)/4",
        "B. (√6 + √2)/4",
        "C. (√3 - 1)/2√2",
        "D. (√3 + 1)/2√2",
      ],
      ans: 0,
      topic: "Trigonometry",
    },
    {
      q: "If sin A = 4/5 and cos B = 12/13, where A and B are acute, find sin(A + B).",
      options: ["A. 56/65", "B. 63/65", "C. 33/65", "D. 16/65"],
      ans: 1,
      topic: "Trigonometry",
    },
    {
      q: "A cone has base radius 7cm and height 24cm. Find its curved surface area. (π = 22/7)",
      options: ["A. 550 cm²", "B. 704 cm²", "C. 550 cm²", "D. 616 cm²"],
      ans: 0,
      topic: "Geometry",
    },
    {
      q: "Find the equation of the line passing through (2, -3) and perpendicular to 3x + 4y = 7.",
      options: [
        "A. 4x - 3y = 17",
        "B. 3x - 4y = 18",
        "C. 4x - 3y = 1",
        "D. 3x + 4y = -6",
      ],
      ans: 0,
      topic: "Geometry",
    },
    {
      q: "A circle has equation x² + y² - 6x + 4y - 12 = 0. Find its radius.",
      options: ["A. 5", "B. 7", "C. √12", "D. √20"],
      ans: 0,
      topic: "Geometry",
    },
    {
      q: "Find the area of the triangle with vertices (1, 2), (3, 6), and (5, 4).",
      options: ["A. 6", "B. 8", "C. 10", "D. 12"],
      ans: 0,
      topic: "Geometry",
    },
    {
      q: "A sphere of radius 3cm is melted and recast into a cone of height 9cm. Find the base radius of the cone.",
      options: ["A. 3cm", "B. 4cm", "C. 6cm", "D. 9cm"],
      ans: 0,
      topic: "Geometry",
    },
    {
      q: "The mean of five numbers is 12. If one number is excluded, the mean becomes 10. Find the excluded number.",
      options: ["A. 20", "B. 18", "C. 15", "D. 12"],
      ans: 0,
      topic: "Statistics",
    },
    {
      q: "Find the standard deviation of the numbers: 2, 4, 6, 8, 10.",
      options: ["A. 2√2", "B. 2√5", "C. √10", "D. √8"],
      ans: 0,
      topic: "Statistics",
    },
    {
      q: "A bag contains 4 red and 6 blue balls. Two balls are drawn without replacement. Find the probability that both are red.",
      options: ["A. 2/15", "B. 4/25", "C. 2/5", "D. 1/3"],
      ans: 0,
      topic: "Statistics",
    },
    {
      q: "If the variance of a data set is 16, what is its standard deviation?",
      options: ["A. 256", "B. 8", "C. 4", "D. 2"],
      ans: 2,
      topic: "Statistics",
    },
    {
      q: "In how many ways can 6 people be seated in a row if two particular people must sit together?",
      options: ["A. 120", "B. 240", "C. 720", "D. 48"],
      ans: 1,
      topic: "Statistics",
    },
    {
      q: "Find the median of the frequency distribution: 1(3), 2(5), 3(7), 4(4), 5(1).",
      options: ["A. 2", "B. 3", "C. 2.5", "D. 3.5"],
      ans: 1,
      topic: "Statistics",
    },
    {
      q: "If 314₅ - 243₅ = 121₅, find the value of the unknown base.",
      options: ["A. 5", "B. 6", "C. 7", "D. 8"],
      ans: 0,
      topic: "Number",
    },
    {
      q: "Simplify: (2√3 + √5)(2√3 - √5).",
      options: ["A. 7", "B. 17", "C. 12 - 5", "D. 12 + 5"],
      ans: 0,
      topic: "Number",
    },
    {
      q: "Find the HCF of 2³ × 3² × 5, 2² × 3³ × 5², and 2⁴ × 3 × 5³.",
      options: [
        "A. 2² × 3 × 5",
        "B. 2³ × 3² × 5",
        "C. 2² × 3² × 5",
        "D. 2 × 3 × 5",
      ],
      ans: 0,
      topic: "Number",
    },
    {
      q: "Express 0.454545... as a fraction in lowest terms.",
      options: ["A. 5/11", "B. 45/100", "C. 9/20", "D. 5/9"],
      ans: 0,
      topic: "Number",
    },
    {
      q: "A man deposits ₦50,000 in a bank at 8% per annum simple interest. How much will he have after 3 years?",
      options: ["A. ₦58,000", "B. ₦62,000", "C. ₦54,000", "D. ₦56,000"],
      ans: 1,
      topic: "Financial Maths",
    },
    {
      q: "Find the compound interest on ₦20,000 for 2 years at 10% per annum compounded annually.",
      options: ["A. ₦4,000", "B. ₦4,200", "C. ₦4,400", "D. ₦4,100"],
      ans: 1,
      topic: "Financial Maths",
    },
    {
      q: "An article costing ₦800 is sold at a profit of 25%. Find the selling price.",
      options: ["A. ₦900", "B. ₦1,000", "C. ₦1,200", "D. ₦850"],
      ans: 1,
      topic: "Financial Maths",
    },
    {
      q: "A car depreciates by 15% each year. If it costs ₦2,000,000 now, what will it be worth after 2 years?",
      options: [
        "A. ₦1,445,000",
        "B. ₦1,700,000",
        "C. ₦1,445,500",
        "D. ₦1,520,000",
      ],
      ans: 0,
      topic: "Financial Maths",
    },

    {
      q: "Find the angle between the lines y = 2x + 3 and y = -3x + 1.",
      options: ["A. 45°", "B. 60°", "C. 75.96°", "D. 90°"],
      ans: 2,
      topic: "Geometry",
    },

    {
      q: "Find the amplitude of y = 3sin(2x) + 4cos(2x).",
      options: ["A. 3", "B. 4", "C. 5", "D. 7"],
      ans: 2,
      topic: "Trigonometry",
    },
    {
      q: "If y = e^(2x)sin(3x), find dy/dx.",
      options: [
        "A. e^(2x)(2sin3x + 3cos3x)",
        "B. e^(2x)(2sin3x - 3cos3x)",
        "C. 2e^(2x)sin3x",
        "D. 3e^(2x)cos3x",
      ],
      ans: 0,
      topic: "Calculus",
    },
    {
      q: "Solve the inequality: |2x - 3| ≤ 5",
      options: [
        "A. -1 ≤ x ≤ 4",
        "B. 1 ≤ x ≤ 4",
        "C. -4 ≤ x ≤ 1",
        "D. 0 ≤ x ≤ 4",
      ],
      ans: 0,
      topic: "Algebra",
    },
    {
      q: "In a right triangle, if sin(θ) = 3/5, what is cos(θ)?",
      options: ["A. 3/5", "B. 4/5", "C. 5/3", "D. 5/4"],
      ans: 1,
      topic: "Trigonometry",
    },
    {
      q: "What is the probability of rolling a 6 on a fair die?",
      options: ["A. 1/3", "B. 1/4", "C. 1/6", "D. 1/2"],
      ans: 2,
      topic: "Probability",
    },
    {
      q: "Find the area of a circle with radius 7cm (π = 22/7).",
      options: ["A. 44cm²", "B. 154cm²", "C. 308cm²", "D. 616cm²"],
      ans: 1,
      topic: "Geometry",
    },
    {
      q: "Simplify: (2³)²",
      options: ["A. 16", "B. 32", "C. 64", "D. 128"],
      ans: 2,
      topic: "Indices",
    },
    {
      q: "What is the sum of the first 10 terms of the arithmetic sequence: 2, 5, 8, 11...?",
      options: ["A. 155", "B. 160", "C. 165", "D. 170"],
      ans: 0,
      topic: "Sequences",
    },
  ],
  physics: [
    {
      q: "What is the SI unit of force?",
      options: ["A. Watt", "B. Joule", "C. Newton", "D. Pascal"],
      ans: 2,
      topic: "Mechanics",
    },
    {
      q: "A projectile is fired at an angle of 30° to the horizontal with initial velocity 20 m/s. Calculate the maximum height reached. (g = 10 m/s²)",
      options: ["A. 5 m", "B. 10 m", "C. 15 m", "D. 20 m"],
      ans: 0,
      topic: "Mechanics",
    },
    {
      q: "A body of mass 5 kg moving at 10 m/s collides with a stationary body of mass 3 kg. If they move together after collision, find their common velocity.",
      options: ["A. 6.25 m/s", "B. 5.0 m/s", "C. 8.0 m/s", "D. 4.5 m/s"],
      ans: 0,
      topic: "Mechanics",
    },
    {
      q: "A simple pendulum of length 1 m has a period of 2 s on Earth. What would be its period on a planet where g = 2.5 m/s²?",
      options: ["A. 1 s", "B. 2 s", "C. 4 s", "D. 6 s"],
      ans: 2,
      topic: "Mechanics",
    },
    {
      q: "A car accelerates uniformly from rest to 30 m/s in 10 s, then maintains this speed for 20 s, then decelerates to rest in 5 s. Find the total distance traveled.",
      options: ["A. 750 m", "B. 850 m", "C. 900 m", "D. 950 m"],
      ans: 0,
      topic: "Mechanics",
    },
    {
      q: "A block of mass 2 kg rests on a rough plane inclined at 30° to the horizontal. If the coefficient of static friction is 0.5, find the minimum force parallel to the plane needed to move the block up the plane.",
      options: ["A. 19.6 N", "B. 9.8 N", "C. 29.4 N", "D. 24.5 N"],
      ans: 2,
      topic: "Mechanics",
    },
    {
      q: "A wheel of radius 0.5 m rotates at 4 revolutions per second. Calculate the linear velocity of a point on the rim.",
      options: ["A. 2π m/s", "B. 4π m/s", "C. 8π m/s", "D. 12.6 m/s"],
      ans: 1,
      topic: "Mechanics",
    },
    {
      q: "A satellite orbits Earth at a height where the gravitational field strength is 4 N/kg. If the satellite has mass 1000 kg, find the centripetal force maintaining its orbit.",
      options: ["A. 250 N", "B. 4000 N", "C. 2500 N", "D. 400 N"],
      ans: 1,
      topic: "Mechanics",
    },
    {
      q: "A uniform rod of length 2 m and weight 50 N is pivoted at one end. What force applied perpendicular to the rod at the other end will keep it horizontal?",
      options: ["A. 25 N", "B. 50 N", "C. 100 N", "D. 12.5 N"],
      ans: 0,
      topic: "Mechanics",
    },

    // ==================== HEAT & THERMODYNAMICS (6 Questions) ====================
    {
      q: "A gas occupies 500 cm³ at 27°C and 760 mmHg. What would be its volume at 127°C and 380 mmHg?",
      options: ["A. 1000 cm³", "B. 1333 cm³", "C. 2000 cm³", "D. 667 cm³"],
      ans: 1,
      topic: "Heat",
    },
    {
      q: "Calculate the work done when 2 moles of an ideal gas expand isothermally at 300 K from 10 L to 20 L. (R = 8.314 J/mol·K, ln 2 = 0.693)",
      options: ["A. 3465 J", "B. 4986 J", "C. 3458 J", "D. 2077 J"],
      ans: 0,
      topic: "Heat",
    },
    {
      q: "A copper rod of length 2 m and cross-sectional area 2 cm² has one end at 100°C and the other at 0°C. Calculate the rate of heat flow. (Thermal conductivity of copper = 400 W/m·K)",
      options: ["A. 4 W", "B. 40 W", "C. 400 W", "D. 4000 W"],
      ans: 1,
      topic: "Heat",
    },
    {
      q: "A Carnot engine operates between reservoirs at 600 K and 300 K. If it absorbs 1200 J from the hot reservoir, how much work does it do?",
      options: ["A. 600 J", "B. 400 J", "C. 800 J", "D. 1000 J"],
      ans: 0,
      topic: "Heat",
    },
    {
      q: "5 kg of ice at 0°C is added to 10 kg of water at 50°C. Find the final temperature. (Specific latent heat of fusion = 336 kJ/kg, specific heat capacity of water = 4200 J/kg·K)",
      options: ["A. 0°C", "B. 10°C", "C. 15°C", "D. 20°C"],
      ans: 0,
      topic: "Heat",
    },
    {
      q: "A progressive wave is represented by y = 0.1 sin(200πt - 20πx). Find the speed of the wave.",
      options: ["A. 10 m/s", "B. 20 m/s", "C. 5 m/s", "D. 15 m/s"],
      ans: 0,
      topic: "Waves",
    },
    {
      q: "In a Young's double-slit experiment, the fringe width is 2 mm when light of wavelength 600 nm is used. What would be the fringe width if the slit separation is halved and the screen distance doubled?",
      options: ["A. 2 mm", "B. 4 mm", "C. 8 mm", "D. 1 mm"],
      ans: 2,
      topic: "Waves",
    },
    {
      q: "A concave mirror of focal length 20 cm forms a real image three times the size of the object. Find the object distance.",
      options: ["A. 26.7 cm", "B. 13.3 cm", "C. 40 cm", "D. 60 cm"],
      ans: 0,
      topic: "Waves",
    },
    {
      q: "A ray of light passes from air into glass of refractive index 1.5 at an angle of incidence of 60°. Find the angle of refraction.",
      options: ["A. 35.3°", "B. 40°", "C. 45°", "D. 30°"],
      ans: 0,
      topic: "Waves",
    },
    {
      q: "A string of length 1 m and mass 5 g is stretched with a tension of 80 N. Find the frequency of its fundamental note.",
      options: ["A. 20 Hz", "B. 40 Hz", "C. 80 Hz", "D. 160 Hz"],
      ans: 1,
      topic: "Waves",
    },
    {
      q: "Three resistors of 2 Ω, 3 Ω, and 6 Ω are connected in parallel. Find the effective resistance.",
      options: ["A. 11 Ω", "B. 1 Ω", "C. 6 Ω", "D. 2 Ω"],
      ans: 1,
      topic: "Electricity",
    },
    {
      q: "A galvanometer of resistance 50 Ω gives full-scale deflection with 2 mA. What resistance must be connected in series to convert it into a voltmeter reading up to 10 V?",
      options: ["A. 4950 Ω", "B. 5000 Ω", "C. 50 Ω", "D. 2500 Ω"],
      ans: 0,
      topic: "Electricity",
    },
    {
      q: "A wire of length 2 m carrying current 5 A is placed perpendicular to a magnetic field of flux density 0.1 T. Calculate the force on the wire.",
      options: ["A. 0.5 N", "B. 1.0 N", "C. 2.0 N", "D. 10 N"],
      ans: 1,
      topic: "Electricity",
    },
    {
      q: "A capacitor of 20 μF is charged to 100 V and then connected across an uncharged capacitor of 30 μF. Find the common potential difference.",
      options: ["A. 40 V", "B. 60 V", "C. 50 V", "D. 25 V"],
      ans: 0,
      topic: "Electricity",
    },
    {
      q: "In an AC circuit, the voltage leads the current by 30°. If the resistance is 10 Ω, find the reactance.",
      options: ["A. 5.77 Ω", "B. 10 Ω", "C. 17.3 Ω", "D. 5 Ω"],
      ans: 0,
      topic: "Electricity",
    },
    {
      q: "A transformer has 500 turns in the primary and 100 turns in the secondary. If the primary voltage is 240 V and the secondary current is 5 A, find the primary current (assuming 100% efficiency).",
      options: ["A. 1 A", "B. 5 A", "C. 25 A", "D. 0.2 A"],
      ans: 0,
      topic: "Electricity",
    },
    {
      q: "A charge of 2 C moves between two points with a potential difference of 10 V. Calculate the work done.",
      options: ["A. 0.2 J", "B. 5 J", "C. 20 J", "D. 12 J"],
      ans: 2,
      topic: "Electricity",
    },
    {
      q: "Calculate the energy of a photon of wavelength 500 nm. (h = 6.6 × 10⁻³⁴ J·s, c = 3 × 10⁸ m/s)",
      options: [
        "A. 3.96 × 10⁻¹⁹ J",
        "B. 3.96 × 10⁻²⁸ J",
        "C. 1.32 × 10⁻²⁷ J",
        "D. 1.32 × 10⁻¹⁹ J",
      ],
      ans: 0,
      topic: "Modern Physics",
    },
    {
      q: "The half-life of a radioactive substance is 4 days. How long will it take for 7/8 of the substance to decay?",
      options: ["A. 4 days", "B. 8 days", "C. 12 days", "D. 16 days"],
      ans: 2,
      topic: "Modern Physics",
    },
    {
      q: "In a photoelectric experiment, the stopping potential is 2 V when light of wavelength 300 nm is used. Find the work function of the metal.",
      options: ["A. 2.14 eV", "B. 4.14 eV", "C. 1.14 eV", "D. 3.14 eV"],
      ans: 0,
      topic: "Modern Physics",
    },
    {
      q: "Calculate the de Broglie wavelength of an electron moving at 10⁶ m/s. (mₑ = 9.1 × 10⁻³¹ kg, h = 6.6 × 10⁻³⁴ J·s)",
      options: [
        "A. 7.3 × 10⁻¹⁰ m",
        "B. 7.3 × 10⁻⁹ m",
        "C. 1.4 × 10⁻⁹ m",
        "D. 1.4 × 10⁻¹⁰ m",
      ],
      ans: 0,
      topic: "Modern Physics",
    },
    {
      q: "The binding energy per nucleon of ⁴He is 7 MeV. Calculate the total binding energy.",
      options: ["A. 7 MeV", "B. 14 MeV", "C. 28 MeV", "D. 56 MeV"],
      ans: 2,
      topic: "Modern Physics",
    },
    {
      q: "In a nuclear reaction: ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + energy. How much mass is converted to energy if 200 MeV is released per fission? (1 u = 931 MeV)",
      options: ["A. 0.215 u", "B. 0.431 u", "C. 0.108 u", "D. 1.0 u"],
      ans: 0,
      topic: "Modern Physics",
    },

    // ==================== PROPERTIES OF MATTER (6 Questions) ====================
    {
      q: "A wire of length 2 m and diameter 1 mm extends by 1 mm when stretched by a force of 50 N. Calculate Young's modulus for the material.",
      options: [
        "A. 1.27 × 10¹¹ Pa",
        "B. 2.55 × 10¹¹ Pa",
        "C. 5.1 × 10¹⁰ Pa",
        "D. 1.27 × 10¹⁰ Pa",
      ],
      ans: 0,
      topic: "Properties of Matter",
    },
    {
      q: "Calculate the pressure at a depth of 20 m in water of density 1000 kg/m³. (g = 10 m/s², atmospheric pressure = 10⁵ Pa)",
      options: ["A. 2 × 10⁵ Pa", "B. 3 × 10⁵ Pa", "C. 4 × 10⁵ Pa", "D. 10⁵ Pa"],
      ans: 1,
      topic: "Properties of Matter",
    },
    {
      q: "A metal cube of side 10 cm floats in mercury with 6 cm of its height submerged. Find the density of the metal. (Density of mercury = 13600 kg/m³)",
      options: [
        "A. 8160 kg/m³",
        "B. 13600 kg/m³",
        "C. 6800 kg/m³",
        "D. 2720 kg/m³",
      ],
      ans: 0,
      topic: "Properties of Matter",
    },
    {
      q: "Water flows through a pipe of diameter 4 cm at 2 m/s. Find the flow rate in the pipe.",
      options: [
        "A. 25.1 × 10⁻⁴ m³/s",
        "B. 2.51 × 10⁻³ m³/s",
        "C. 8 × 10⁻⁴ m³/s",
        "D. 4 × 10⁻³ m³/s",
      ],
      ans: 0,
      topic: "Properties of Matter",
    },
    {
      q: "The coefficient of viscosity of a liquid is 0.1 Pa·s. Calculate the viscous force on a sphere of radius 2 mm moving at 0.5 m/s through the liquid.",
      options: [
        "A. 3.77 × 10⁻⁴ N",
        "B. 1.88 × 10⁻⁴ N",
        "C. 7.54 × 10⁻⁴ N",
        "D. 1.0 × 10⁻³ N",
      ],
      ans: 0,
      topic: "Properties of Matter",
    },
    {
      q: "A soap bubble has diameter 4 cm. If the surface tension of soap solution is 0.04 N/m, find the excess pressure inside the bubble.",
      options: ["A. 4 Pa", "B. 8 Pa", "C. 16 Pa", "D. 2 Pa"],
      ans: 0,
      topic: "Properties of Matter",
    },
    {
      q: "Find the magnetic flux density at the center of a circular coil of 100 turns, radius 0.1 m, carrying current 2 A. (μ₀ = 4π × 10⁻⁷ H/m)",
      options: [
        "A. 1.26 × 10⁻³ T",
        "B. 2.51 × 10⁻³ T",
        "C. 4π × 10⁻⁴ T",
        "D. 6.28 × 10⁻⁴ T",
      ],
      ans: 0,
      topic: "Electricity",
    },

    {
      q: "An object is placed 15 cm from a converging lens of focal length 10 cm. Find the magnification.",
      options: ["A. 2", "B. 3", "C. 1.5", "D. 0.5"],
      ans: 0,
      topic: "Waves",
    },

    {
      q: "The efficiency of a heat engine is 40%. If the temperature of the sink is 27°C, find the temperature of the source.",
      options: ["A. 227°C", "B. 327°C", "C. 500°C", "D. 127°C"],
      ans: 0,
      topic: "Heat",
    },

    {
      q: "According to Newton's Third Law, for every action there is:",
      options: [
        "A. An equal and opposite reaction",
        "B. A greater reaction",
        "C. No reaction",
        "D. A lesser reaction",
      ],
      ans: 0,
      topic: "Newton's Laws",
    },
    {
      q: "What is the speed of light in vacuum?",
      options: [
        "A. 3 × 10⁶ m/s",
        "B. 3 × 10⁸ m/s",
        "C. 3 × 10¹⁰ m/s",
        "D. 3 × 10⁴ m/s",
      ],
      ans: 1,
      topic: "Optics",
    },
    {
      q: "Ohm's Law states that V = IR. What does I represent?",
      options: ["A. Voltage", "B. Current", "C. Resistance", "D. Power"],
      ans: 1,
      topic: "Electricity",
    },
    {
      q: "What type of mirror is used in car headlights?",
      options: [
        "A. Plane mirror",
        "B. Convex mirror",
        "C. Concave mirror",
        "D. Cylindrical mirror",
      ],
      ans: 2,
      topic: "Optics",
    },
    {
      q: "The process of heat transfer through electromagnetic waves is called:",
      options: [
        "A. Conduction",
        "B. Convection",
        "C. Radiation",
        "D. Evaporation",
      ],
      ans: 2,
      topic: "Heat",
    },
    {
      q: "What is the formula for kinetic energy?",
      options: ["A. mgh", "B. ½mv²", "C. mv", "D. F × d"],
      ans: 1,
      topic: "Energy",
    },
    {
      q: "Which particle has a positive charge?",
      options: ["A. Electron", "B. Neutron", "C. Proton", "D. Photon"],
      ans: 2,
      topic: "Atomic Physics",
    },
  ],
  chemistry: [
    {
      q: "What is the chemical formula for water?",
      options: ["A. CO₂", "B. H₂O", "C. NaCl", "D. O₂"],
      ans: 1,
      topic: "Chemical Formulas",
    },
    {
      q: "Calculate the wavelength of the first line in the Balmer series of the hydrogen spectrum. (R = 1.097 × 10⁷ m⁻¹)",
      options: ["A. 656.3 nm", "B. 486.1 nm", "C. 434.0 nm", "D. 410.2 nm"],
      ans: 0,
      topic: "Atomic Structure",
    },
    {
      q: "An element has successive ionization energies: 736, 1450, 7740, 10500 kJ/mol. To which group does it belong?",
      options: ["A. Group I", "B. Group II", "C. Group III", "D. Group IV"],
      ans: 1,
      topic: "Atomic Structure",
    },
    {
      q: "Calculate the bond order in O₂²⁻ ion.",
      options: ["A. 1", "B. 1.5", "C. 2", "D. 2.5"],
      ans: 0,
      topic: "Atomic Structure",
    },
    {
      q: "Which hybridization corresponds to a tetrahedral electron geometry with two lone pairs?",
      options: ["A. sp", "B. sp²", "C. sp³", "D. dsp³"],
      ans: 2,
      topic: "Atomic Structure",
    },
    {
      q: "Calculate the formal charge on the central oxygen in ozone (O₃).",
      options: ["A. 0", "B. +1", "C. -1", "D. +2"],
      ans: 0,
      topic: "Atomic Structure",
    },
    {
      q: "The uncertainty in position of an electron is 0.1 nm. Calculate the minimum uncertainty in its velocity. (h = 6.6 × 10⁻³⁴ J·s, mₑ = 9.1 × 10⁻³¹ kg)",
      options: [
        "A. 1.16 × 10⁶ m/s",
        "B. 5.8 × 10⁵ m/s",
        "C. 2.9 × 10⁶ m/s",
        "D. 7.25 × 10⁵ m/s",
      ],
      ans: 0,
      topic: "Atomic Structure",
    },
    {
      q: "10 g of a mixture of CaCO₃ and MgCO₃ produces 2.24 L of CO₂ at STP. Calculate the percentage of CaCO₃ in the mixture.",
      options: ["A. 50%", "B. 60%", "C. 40%", "D. 70%"],
      ans: 0,
      topic: "Stoichiometry",
    },
    {
      q: "A compound contains 40% carbon, 6.67% hydrogen, and 53.33% oxygen. If its molar mass is 180 g/mol, determine its molecular formula.",
      options: ["A. C₆H₁₂O₆", "B. C₅H₁₀O₅", "C. C₄H₈O₄", "D. C₃H₆O₃"],
      ans: 0,
      topic: "Stoichiometry",
    },
    {
      q: "Calculate the molarity of a solution prepared by dissolving 5.85 g NaCl in water to make 250 cm³ solution.",
      options: ["A. 0.1 M", "B. 0.4 M", "C. 0.25 M", "D. 1.0 M"],
      ans: 1,
      topic: "Stoichiometry",
    },
    {
      q: "In the reaction: 2KMnO₄ + 5H₂C₂O₄ + 3H₂SO₄ → K₂SO₄ + 2MnSO₄ + 10CO₂ + 8H₂O, how many moles of H₂C₂O₄ react with 0.2 mol KMnO₄?",
      options: ["A. 0.2", "B. 0.5", "C. 0.4", "D. 1.0"],
      ans: 1,
      topic: "Stoichiometry",
    },
    {
      q: "Calculate the volume of 0.5 M HCl required to neutralize 25 cm³ of 0.2 M Na₂CO₃.",
      options: ["A. 10 cm³", "B. 20 cm³", "C. 25 cm³", "D. 50 cm³"],
      ans: 1,
      topic: "Stoichiometry",
    },
    {
      q: "A gas occupies 500 cm³ at 27°C and 760 mmHg. What volume would it occupy at 127°C and 380 mmHg?",
      options: ["A. 1000 cm³", "B. 1333 cm³", "C. 667 cm³", "D. 2000 cm³"],
      ans: 1,
      topic: "Stoichiometry",
    },
    {
      q: "For the equilibrium: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = -92 kJ/mol. How can the yield of ammonia be increased?",
      options: [
        "A. Increase temperature and pressure",
        "B. Decrease temperature and increase pressure",
        "C. Increase temperature and decrease pressure",
        "D. Decrease both temperature and pressure",
      ],
      ans: 1,
      topic: "Equilibrium",
    },
    {
      q: "At equilibrium for H₂(g) + I₂(g) ⇌ 2HI(g), [H₂] = 0.1 M, [I₂] = 0.2 M, [HI] = 0.8 M. Calculate Kc.",
      options: ["A. 0.04", "B. 32", "C. 16", "D. 4"],
      ans: 1,
      topic: "Equilibrium",
    },
    {
      q: "The solubility product of CaF₂ is 3.2 × 10⁻¹¹. Calculate its solubility in mol/L.",
      options: ["A. 2 × 10⁻⁴", "B. 4 × 10⁻⁴", "C. 2 × 10⁻³", "D. 4 × 10⁻³"],
      ans: 0,
      topic: "Equilibrium",
    },
    {
      q: "For a weak acid HA with Ka = 1.8 × 10⁻⁵, calculate the pH of 0.1 M solution.",
      options: ["A. 2.87", "B. 3.37", "C. 2.37", "D. 4.74"],
      ans: 0,
      topic: "Equilibrium",
    },
    {
      q: "Calculate the standard cell potential for Zn|Zn²⁺||Cu²⁺|Cu. (E° Zn²⁺/Zn = -0.76 V, E° Cu²⁺/Cu = +0.34 V)",
      options: ["A. +1.10 V", "B. -1.10 V", "C. +0.42 V", "D. -0.42 V"],
      ans: 0,
      topic: "Electrochemistry",
    },
    {
      q: "How many Faradays are required to deposit 32 g of copper from Cu²⁺ solution? (Cu = 64 g/mol)",
      options: ["A. 0.5 F", "B. 1 F", "C. 2 F", "D. 4 F"],
      ans: 1,
      topic: "Electrochemistry",
    },
    {
      q: "Calculate the emf of a concentration cell with [Zn²⁺] = 0.01 M and [Zn²⁺] = 1.0 M at 25°C.",
      options: ["A. 0.059 V", "B. 0.0295 V", "C. 0.118 V", "D. 0.085 V"],
      ans: 0,
      topic: "Electrochemistry",
    },
    {
      q: "Which reagent can distinguish between ethane and ethene?",
      options: ["A. NaOH", "B. HCl", "C. Bromine water", "D. H₂SO₄"],
      ans: 2,
      topic: "Organic Chemistry",
    },
    {
      q: "The IUPAC name of CH₃CH(CH₃)CH₂CH₂OH is:",
      options: [
        "A. 3-methylbutan-1-ol",
        "B. 2-methylbutan-4-ol",
        "C. 3-methylbutan-4-ol",
        "D. 2-methylbutan-1-ol",
      ],
      ans: 0,
      topic: "Organic Chemistry",
    },
    {
      q: "What is the product when ethanol is heated with excess concentrated H₂SO₄ at 170°C?",
      options: [
        "A. Ethoxyethane",
        "B. Ethene",
        "C. Ethanoic acid",
        "D. Ethanal",
      ],
      ans: 1,
      topic: "Organic Chemistry",
    },
    {
      q: "Which compound gives a positive iodoform test?",
      options: ["A. Methanol", "B. Ethanol", "C. Propan-1-ol", "D. Butan-1-ol"],
      ans: 1,
      topic: "Organic Chemistry",
    },
    {
      q: "Which element has the highest first ionization energy?",
      options: ["A. Na", "B. Mg", "C. Al", "D. Si"],
      ans: 1,
      topic: "Periodic Chemistry",
    },
    {
      q: "The oxide that dissolves in water to form a solution with pH < 7 is:",
      options: ["A. Na₂O", "B. CaO", "C. SO₂", "D. MgO"],
      ans: 2,
      topic: "Periodic Chemistry",
    },
    {
      q: "Which halogen is the strongest oxidizing agent?",
      options: ["A. F₂", "B. Cl₂", "C. Br₂", "D. I₂"],
      ans: 0,
      topic: "Periodic Chemistry",
    },
    {
      q: "When chlorine water is added to a solution of bromide ions, what occurs?",
      options: [
        "A. No reaction",
        "B. Bromine is displaced",
        "C. Chlorine is reduced to Cl⁻",
        "D. Both B and C",
      ],
      ans: 3,
      topic: "Periodic Chemistry",
    },
    {
      q: "Which compound gives a yellow precipitate with K₂CrO₄ solution acidified with ethanoic acid?",
      options: ["A. Pb(NO₃)₂", "B. BaCl₂", "C. CaCl₂", "D. KCl"],
      ans: 0,
      topic: "Periodic Chemistry",
    },
    {
      q: "The reaction of benzene with CH₃Cl in presence of AlCl₃ is called:",
      options: [
        "A. Nitration",
        "B. Sulfonation",
        "C. Friedel-Crafts alkylation",
        "D. Halogenation",
      ],
      ans: 2,
      topic: "Organic Chemistry",
    },
    {
      q: "How many structural isomers does C₄H₉OH (butanol) have?",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
      ans: 2,
      topic: "Organic Chemistry",
    },
    {
      q: "During electrolysis of dilute H₂SO₄ using platinum electrodes, what is the ratio of volumes of gases evolved at cathode and anode?",
      options: ["A. 1:1", "B. 2:1", "C. 1:2", "D. 4:1"],
      ans: 1,
      topic: "Electrochemistry",
    },
    {
      q: "The standard reduction potentials are: Fe³⁺/Fe²⁺ = +0.77 V, Sn⁴⁺/Sn²⁺ = +0.15 V. Calculate E°cell for 2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺.",
      options: ["A. 0.62 V", "B. 0.92 V", "C. 1.24 V", "D. 0.31 V"],
      ans: 0,
      topic: "Electrochemistry",
    },
    {
      q: "Calculate the pH of a buffer solution containing 0.1 M CH₃COOH and 0.2 M CH₃COONa. (Ka = 1.8 × 10⁻⁵)",
      options: ["A. 4.74", "B. 5.04", "C. 4.44", "D. 5.44"],
      ans: 1,
      topic: "Equilibrium",
    },
    {
      q: "Calculate the empirical formula of a compound with 69.6% Mn and 30.4% O.",
      options: ["A. MnO", "B. MnO₂", "C. Mn₂O₃", "D. Mn₃O₄"],
      ans: 1,
      topic: "Stoichiometry",
    },
    {
      q: "Which species has the same bond order as NO⁺?",
      options: ["A. N₂", "B. O₂", "C. CO", "D. Both A and C"],
      ans: 3,
      topic: "Atomic Structure",
    },

    {
      q: "Which gas is released during photosynthesis?",
      options: ["A. Carbon dioxide", "B. Oxygen", "C. Nitrogen", "D. Hydrogen"],
      ans: 1,
      topic: "Organic Chemistry",
    },
    {
      q: "What is the pH value of pure water?",
      options: ["A. 0", "B. 7", "C. 14", "D. 1"],
      ans: 1,
      topic: "Acids and Bases",
    },
    {
      q: "The process of converting iron to rust is called:",
      options: [
        "A. Reduction",
        "B. Oxidation",
        "C. Neutralization",
        "D. Fermentation",
      ],
      ans: 1,
      topic: "Redox Reactions",
    },
    {
      q: "Which element has the atomic number 1?",
      options: ["A. Helium", "B. Oxygen", "C. Hydrogen", "D. Carbon"],
      ans: 2,
      topic: "Periodic Table",
    },
    {
      q: "What type of bond is formed between sodium and chlorine?",
      options: [
        "A. Covalent bond",
        "B. Ionic bond",
        "C. Metallic bond",
        "D. Hydrogen bond",
      ],
      ans: 1,
      topic: "Chemical Bonding",
    },
    {
      q: "Catalysts work by:",
      options: [
        "A. Increasing activation energy",
        "B. Decreasing activation energy",
        "C. Changing the products",
        "D. Being consumed in the reaction",
      ],
      ans: 1,
      topic: "Reaction Kinetics",
    },
    {
      q: "Which gas is known as laughing gas?",
      options: ["A. CO₂", "B. NO₂", "C. N₂O", "D. SO₂"],
      ans: 2,
      topic: "Inorganic Chemistry",
    },
  ],
  biology: [
    {
      q: "What is the powerhouse of the cell?",
      options: [
        "A. Nucleus",
        "B. Mitochondria",
        "C. Ribosome",
        "D. Golgi body",
      ],
      ans: 1,
      topic: "Cell Biology",
    },
    {
      q: "In a food chain: Grass → Grasshopper → Frog → Snake → Hawk. If the hawk contains 100 kJ of energy, how much energy was originally in the grass? (Assume 10% efficiency at each level)",
      options: [
        "A. 10,000 kJ",
        "B. 100,000 kJ",
        "C. 1,000,000 kJ",
        "D. 1,000 kJ",
      ],
      ans: 1,
      topic: "Ecology",
    },
    {
      q: "Which biome has the highest biodiversity?",
      options: [
        "A. Tundra",
        "B. Desert",
        "C. Tropical rainforest",
        "D. Grassland",
      ],
      ans: 2,
      topic: "Ecology",
    },
    {
      q: "Calculate the Simpson's Diversity Index for a community with 5 species having abundances: 25, 25, 25, 15, 10 individuals.",
      options: ["A. 0.8", "B. 0.9", "C. 0.7", "D. 0.6"],
      ans: 0,
      topic: "Ecology",
    },
    {
      q: "In a dihybrid cross AaBb × AaBb, what is the probability of getting aabb offspring?",
      options: ["A. 1/16", "B. 1/4", "C. 1/8", "D. 3/16"],
      ans: 0,
      topic: "Genetics",
    },
    {
      q: "A man with blood group AB marries a woman with blood group O. What are the possible blood groups of their children?",
      options: [
        "A. A and B only",
        "B. AB and O only",
        "C. A, B, AB, O",
        "D. AB only",
      ],
      ans: 0,
      topic: "Genetics",
    },
    {
      q: "Color blindness is X-linked recessive. If a normal-visioned man marries a carrier woman, what is the probability their son will be color blind?",
      options: ["A. 0%", "B. 25%", "C. 50%", "D. 100%"],
      ans: 2,
      topic: "Genetics",
    },
    {
      q: "What is the phenotypic ratio in a test cross of a heterozygous tall pea plant?",
      options: ["A. 1:1", "B. 3:1", "C. 9:3:3:1", "D. 1:2:1"],
      ans: 0,
      topic: "Genetics",
    },
    {
      q: "During which stage of mitosis do chromosomes align at the equator?",
      options: ["A. Prophase", "B. Metaphase", "C. Anaphase", "D. Telophase"],
      ans: 1,
      topic: "Cell Biology",
    },
    {
      q: "Which organelle is responsible for protein synthesis?",
      options: [
        "A. Mitochondria",
        "B. Golgi body",
        "C. Ribosome",
        "D. Lysosome",
      ],
      ans: 2,
      topic: "Cell Biology",
    },
    {
      q: "What is the function of the rough endoplasmic reticulum?",
      options: [
        "A. Lipid synthesis",
        "B. Protein synthesis",
        "C. Detoxification",
        "D. ATP production",
      ],
      ans: 1,
      topic: "Cell Biology",
    },
    {
      q: "Where does most nutrient absorption occur in the digestive system?",
      options: [
        "A. Stomach",
        "B. Large intestine",
        "C. Small intestine",
        "D. Esophagus",
      ],
      ans: 2,
      topic: "Human Physiology",
    },
    {
      q: "Which hormone stimulates glycogenolysis in the liver?",
      options: ["A. Insulin", "B. Glucagon", "C. Thyroxine", "D. Cortisol"],
      ans: 1,
      topic: "Human Physiology",
    },
    {
      q: "What is the normal pH range of human blood?",
      options: ["A. 6.8-7.0", "B. 7.35-7.45", "C. 7.5-8.0", "D. 6.5-7.0"],
      ans: 1,
      topic: "Human Physiology",
    },
    {
      q: "Which blood vessel carries oxygenated blood from the lungs to the heart?",
      options: [
        "A. Pulmonary artery",
        "B. Pulmonary vein",
        "C. Vena cava",
        "D. Aorta",
      ],
      ans: 1,
      topic: "Human Physiology",
    },
    {
      q: "Which pigment is essential for photosynthesis?",
      options: [
        "A. Carotene",
        "B. Xanthophyll",
        "C. Chlorophyll",
        "D. Anthocyanin",
      ],
      ans: 2,
      topic: "Plant Physiology",
    },
    {
      q: "Transpiration pull is mainly responsible for:",
      options: [
        "A. Photosynthesis",
        "B. Water movement in xylem",
        "C. Nutrient absorption",
        "D. Gas exchange",
      ],
      ans: 1,
      topic: "Plant Physiology",
    },
    {
      q: "What is the end product of glycolysis?",
      options: ["A. Glucose", "B. Pyruvate", "C. CO₂", "D. Ethanol"],
      ans: 1,
      topic: "Plant Physiology",
    },
    {
      q: "Which plant hormone promotes cell elongation?",
      options: ["A. Abscisic acid", "B. Ethylene", "C. Auxin", "D. Cytokinin"],
      ans: 2,
      topic: "Plant Physiology",
    },

    // EVOLUTION (3)
    {
      q: "Who proposed the theory of evolution by natural selection?",
      options: ["A. Lamarck", "B. Darwin", "C. Wallace", "D. Mendel"],
      ans: 1,
      topic: "Evolution",
    },
    {
      q: "Which disease is caused by a virus?",
      options: ["A. Tuberculosis", "B. Malaria", "C. AIDS", "D. Typhoid"],
      ans: 2,
      topic: "Microorganisms",
    },
    {
      q: "Which bacteria are responsible for nitrogen fixation in legumes?",
      options: [
        "A. E. coli",
        "B. Rhizobium",
        "C. Streptococcus",
        "D. Lactobacillus",
      ],
      ans: 1,
      topic: "Microorganisms",
    },
    {
      q: "Yeast is used in bread making because it produces:",
      options: ["A. Alcohol", "B. CO₂", "C. Lactic acid", "D. Oxygen"],
      ans: 1,
      topic: "Microorganisms",
    },
    {
      q: "What is the term for similar structures in different species due to common ancestry?",
      options: ["A. Analogous", "B. Homologous", "C. Vestigial", "D. Adaptive"],
      ans: 1,
      topic: "Evolution",
    },
    {
      q: "Industrial melanism in peppered moths is an example of:",
      options: [
        "A. Genetic drift",
        "B. Natural selection",
        "C. Mutation",
        "D. Gene flow",
      ],
      ans: 1,
      topic: "Evolution",
    },
    {
      q: "What is the functional unit of the kidney?",
      options: ["A. Neuron", "B. Nephron", "C. Alveolus", "D. Villus"],
      ans: 1,
      topic: "Human Physiology",
    },
    {
      q: "Which part of the brain controls balance and coordination?",
      options: [
        "A. Cerebrum",
        "B. Cerebellum",
        "C. Medulla oblongata",
        "D. Hypothalamus",
      ],
      ans: 1,
      topic: "Human Physiology",
    },
    {
      q: "In which phase of the cell cycle does DNA replication occur?",
      options: ["A. G1", "B. S", "C. G2", "D. M"],
      ans: 1,
      topic: "Cell Biology",
    },
    {
      q: "Which structure maintains cell shape in plant cells?",
      options: [
        "A. Cell membrane",
        "B. Cytoplasm",
        "C. Cell wall",
        "D. Nucleus",
      ],
      ans: 2,
      topic: "Cell Biology",
    },
    {
      q: "What is the osmotic potential of pure water?",
      options: ["A. Negative", "B. Zero", "C. Positive", "D. Variable"],
      ans: 1,
      topic: "Cell Biology",
    },
    {
      q: "Which nitrogenous base is found in RNA but not in DNA?",
      options: ["A. Adenine", "B. Guanine", "C. Uracil", "D. Cytosine"],
      ans: 2,
      topic: "Genetics",
    },
    {
      q: "During DNA replication, what enzyme joins Okazaki fragments on the lagging strand?",
      options: ["A. Helicase", "B. DNA polymerase", "C. Ligase", "D. Primase"],
      ans: 2,
      topic: "Genetics",
    },
    {
      q: "In nitrogen fixation, which bacteria convert ammonia to nitrites?",
      options: [
        "A. Azotobacter",
        "B. Nitrosomonas",
        "C. Nitrobacter",
        "D. Clostridium",
      ],
      ans: 1,
      topic: "Ecology",
    },
    {
      q: "What is the carrying capacity of an environment?",
      options: [
        "A. Maximum birth rate",
        "B. Maximum population size the environment can sustain",
        "C. Immigration rate",
        "D. Death rate",
      ],
      ans: 1,
      topic: "Ecology",
    },
    {
      q: "Which ecological relationship benefits one organism while harming another?",
      options: [
        "A. Mutualism",
        "B. Commensalism",
        "C. Parasitism",
        "D. Neutralism",
      ],
      ans: 2,
      topic: "Ecology",
    },
    {
      q: "Photosynthesis occurs in which part of the plant?",
      options: ["A. Roots", "B. Stem", "C. Leaves", "D. Flowers"],
      ans: 2,
      topic: "Plant Biology",
    },
    {
      q: "Which blood cells are responsible for fighting infections?",
      options: [
        "A. Red blood cells",
        "B. Platelets",
        "C. White blood cells",
        "D. Plasma cells",
      ],
      ans: 2,
      topic: "Human Biology",
    },
    {
      q: "DNA stands for:",
      options: [
        "A. Deoxyribonucleic acid",
        "B. Diribonucleic acid",
        "C. Deoxyribose nucleic acid",
        "D. Dinucleic acid",
      ],
      ans: 0,
      topic: "Genetics",
    },
    {
      q: "What is the largest organ in the human body?",
      options: ["A. Liver", "B. Brain", "C. Skin", "D. Heart"],
      ans: 2,
      topic: "Anatomy",
    },
    {
      q: "Which gas do humans exhale?",
      options: ["A. Oxygen", "B. Nitrogen", "C. Carbon dioxide", "D. Hydrogen"],
      ans: 2,
      topic: "Respiration",
    },
    {
      q: "Mendel is known as the father of:",
      options: ["A. Evolution", "B. Genetics", "C. Ecology", "D. Cell theory"],
      ans: 1,
      topic: "Genetics",
    },
    {
      q: "What is the basic unit of life?",
      options: ["A. Tissue", "B. Organ", "C. Cell", "D. System"],
      ans: 2,
      topic: "Cell Biology",
    },
  ],
  commerce: [
    {
      q: "What is the primary function of commerce?",
      options: [
        "A. Production",
        "B. Exchange of goods and services",
        "C. Consumption",
        "D. Manufacturing",
      ],
      ans: 1,
      topic: "Introduction to Commerce",
    },
    {
      q: "Which document is used when goods are sent for sale on approval?",
      options: [
        "A. Invoice",
        "B. Pro forma invoice",
        "C. Consignment note",
        "D. Delivery note",
      ],
      ans: 1,
      topic: "Trade",
    },
    {
      q: "The difference between visible exports and visible imports is:",
      options: [
        "A. Balance of trade",
        "B. Balance of payments",
        "C. Terms of trade",
        "D. Exchange rate",
      ],
      ans: 0,
      topic: "Trade",
    },
    {
      q: "Entrepôt trade involves:",
      options: [
        "A. Importing for re-export",
        "B. Direct export",
        "C. Home trade only",
        "D. Barter trade",
      ],
      ans: 0,
      topic: "Trade",
    },
    {
      q: "Which is a barrier to international trade?",
      options: [
        "A. Free trade zone",
        "B. Common market",
        "C. Tariff",
        "D. Customs union",
      ],
      ans: 2,
      topic: "Trade",
    },
    {
      q: "A letter of credit is issued by:",
      options: [
        "A. Exporter",
        "B. Importer",
        "C. Bank",
        "D. Insurance company",
      ],
      ans: 2,
      topic: "Trade",
    },
    {
      q: "The document of title to goods in international trade is:",
      options: ["A. Bill of lading", "B. Invoice", "C. Quotation", "D. Order"],
      ans: 0,
      topic: "Trade",
    },
    {
      q: "Counter trade is a form of:",
      options: [
        "A. Cash transaction",
        "B. Credit transaction",
        "C. Barter",
        "D. Hire purchase",
      ],
      ans: 2,
      topic: "Trade",
    },
    {
      q: "ECOWAS is an example of:",
      options: [
        "A. Bilateral trade",
        "B. Regional economic group",
        "C. Multilateral trade",
        "D. Global trade",
      ],
      ans: 1,
      topic: "Trade",
    },
    {
      q: "Which advertising medium has the widest reach?",
      options: ["A. Radio", "B. Television", "C. Internet", "D. Newspaper"],
      ans: 2,
      topic: "Aids to Trade",
    },
    {
      q: "The principle of utmost good faith applies to:",
      options: ["A. Banking", "B. Insurance", "C. Transport", "D. Warehousing"],
      ans: 1,
      topic: "Aids to Trade",
    },
    {
      q: "A promissory note is drawn by:",
      options: ["A. Creditor", "B. Debtor", "C. Bank", "D. Government"],
      ans: 1,
      topic: "Aids to Trade",
    },

    // BUSINESS UNITS (6)
    {
      q: "In a limited liability company, shareholders' liability is limited to:",
      options: [
        "A. Total assets",
        "B. Amount unpaid on shares",
        "C. Company's debts",
        "D. Personal property",
      ],
      ans: 1,
      topic: "Business Units",
    },
    {
      q: "Which business unit has the easiest formation?",
      options: [
        "A. Public company",
        "B. Partnership",
        "C. Sole proprietorship",
        "D. Cooperative",
      ],
      ans: 2,
      topic: "Business Units",
    },
    {
      q: "A sleeping partner:",
      options: [
        "A. Takes active part in management",
        "B. Contributes capital only",
        "C. Is unknown to public",
        "D. Has unlimited liability",
      ],
      ans: 1,
      topic: "Business Units",
    },
    {
      q: "A cooperative society is formed primarily to:",
      options: [
        "A. Maximize profit",
        "B. Serve members' needs",
        "C. Employ workers",
        "D. Pay tax",
      ],
      ans: 1,
      topic: "Business Units",
    },
    {
      q: "The document that regulates a company's internal affairs is:",
      options: [
        "A. Memorandum of association",
        "B. Articles of association",
        "C. Prospectus",
        "D. Certificate of incorporation",
      ],
      ans: 1,
      topic: "Business Units",
    },
    {
      q: "A public corporation is owned by:",
      options: [
        "A. Private individuals",
        "B. Government",
        "C. Shareholders",
        "D. Foreigners",
      ],
      ans: 1,
      topic: "Business Units",
    },

    // MARKETING (6)
    {
      q: "The four Ps of marketing mix are:",
      options: [
        "A. Product, Price, Place, Promotion",
        "B. Product, Price, Profit, Place",
        "C. Production, Price, Place, Promotion",
        "D. Product, Profit, Place, People",
      ],
      ans: 0,
      topic: "Marketing",
    },
    {
      q: "Market segmentation is based on all except:",
      options: [
        "A. Demographics",
        "B. Psychographics",
        "C. Profit maximization",
        "D. Geography",
      ],
      ans: 2,
      topic: "Marketing",
    },
    {
      q: "A brand name is an example of:",
      options: ["A. Product", "B. Packaging", "C. Labeling", "D. Branding"],
      ans: 3,
      topic: "Marketing",
    },
    {
      q: "Which pricing strategy sets low price to enter market?",
      options: [
        "A. Skimming",
        "B. Penetration",
        "C. Premium",
        "D. Psychological",
      ],
      ans: 1,
      topic: "Marketing",
    },
    {
      q: "Middlemen in distribution channel are:",
      options: [
        "A. Producers",
        "B. Wholesalers and retailers",
        "C. Consumers",
        "D. Advertisers",
      ],
      ans: 1,
      topic: "Marketing",
    },
    {
      q: "Consumer protection laws aim to:",
      options: [
        "A. Help producers",
        "B. Protect consumers from exploitation",
        "C. Increase prices",
        "D. Reduce competition",
      ],
      ans: 1,
      topic: "Marketing",
    },

    // FINANCE & BUSINESS DOCUMENTS (6)
    {
      q: "A cheque crossed 'not negotiable' means:",
      options: [
        "A. Cannot be cashed",
        "B. Cannot be transferred by mere delivery",
        "C. Must be deposited",
        "D. Is invalid",
      ],
      ans: 1,
      topic: "Finance",
    },
    {
      q: "Which is not a characteristic of money?",
      options: [
        "A. Durability",
        "B. Homogeneity",
        "C. Perishability",
        "D. Divisibility",
      ],
      ans: 2,
      topic: "Finance",
    },
    {
      q: "The CBN controls money supply through:",
      options: [
        "A. Fiscal policy",
        "B. Monetary policy",
        "C. Trade policy",
        "D. Industrial policy",
      ],
      ans: 1,
      topic: "Finance",
    },
    {
      q: "A post-dated cheque is one that is:",
      options: [
        "A. Dated today",
        "B. Dated in the future",
        "C. Dated in the past",
        "D. Not dated",
      ],
      ans: 1,
      topic: "Finance",
    },
    {
      q: "The drawer of a cheque is the:",
      options: [
        "A. Bank",
        "B. Person who writes the cheque",
        "C. Person who receives payment",
        "D. Payee",
      ],
      ans: 1,
      topic: "Finance",
    },
    {
      q: "Which document invites the public to buy shares?",
      options: [
        "A. Memorandum",
        "B. Articles",
        "C. Prospectus",
        "D. Certificate",
      ],
      ans: 2,
      topic: "Finance",
    },

    // E-COMMERCE & MODERN TRENDS (6)
    {
      q: "B2C in e-commerce means:",
      options: [
        "A. Business to Company",
        "B. Business to Consumer",
        "C. Bank to Customer",
        "D. Buyer to Consumer",
      ],
      ans: 1,
      topic: "E-Commerce",
    },
    {
      q: "Cryptocurrency is an example of:",
      options: [
        "A. Fiat money",
        "B. Digital currency",
        "C. Commodity money",
        "D. Representative money",
      ],
      ans: 1,
      topic: "E-Commerce",
    },
    {
      q: "ATM stands for:",
      options: [
        "A. Automatic Transfer Machine",
        "B. Automated Teller Machine",
        "C. Automatic Teller Money",
        "D. Automated Transfer Money",
      ],
      ans: 1,
      topic: "E-Commerce",
    },
    {
      q: "POS terminal is used for:",
      options: [
        "A. Sending emails",
        "B. Processing card payments",
        "C. Making calls",
        "D. Storing goods",
      ],
      ans: 1,
      topic: "E-Commerce",
    },
    {
      q: "Mobile banking is an example of:",
      options: [
        "A. Traditional banking",
        "B. E-banking",
        "C. Merchant banking",
        "D. Development banking",
      ],
      ans: 1,
      topic: "E-Commerce",
    },
    {
      q: "The main advantage of e-commerce is:",
      options: [
        "A. High cost",
        "B. Global reach",
        "C. Limited access",
        "D. Physical presence required",
      ],
      ans: 1,
      topic: "E-Commerce",
    },

    // AIDS TO TRADE (8)
    {
      q: "Which bank is known as the banker's bank?",
      options: [
        "A. Commercial bank",
        "B. Central bank",
        "C. Merchant bank",
        "D. Development bank",
      ],
      ans: 1,
      topic: "Aids to Trade",
    },
    {
      q: "The function of insurance that restores the insured to former position is:",
      options: [
        "A. Risk transfer",
        "B. Indemnity",
        "C. Pooling of risks",
        "D. Investment",
      ],
      ans: 1,
      topic: "Aids to Trade",
    },
    {
      q: "Which is not a function of the central bank?",
      options: [
        "A. Issuing currency",
        "B. Accepting deposits from public",
        "C. Banker to government",
        "D. Lender of last resort",
      ],
      ans: 1,
      topic: "Aids to Trade",
    },
    {
      q: "A bill of exchange is dishonored when:",
      options: [
        "A. It is accepted",
        "B. It is not paid on due date",
        "C. It is discounted",
        "D. It is endorsed",
      ],
      ans: 1,
      topic: "Aids to Trade",
    },
    {
      q: "Warehousing that stores goods before duty payment is:",
      options: [
        "A. Private warehouse",
        "B. Public warehouse",
        "C. Bonded warehouse",
        "D. Cold storage",
      ],
      ans: 2,
      topic: "Aids to Trade",
    },
    {
      q: "Which document is used to request payment from a buyer?",
      options: ["A. Invoice", "B. Receipt", "C. Cheque", "D. Bill of exchange"],
      ans: 0,
      topic: "Commercial Documents",
    },
    {
      q: "A person who buys and sells goods is called:",
      options: ["A. Consumer", "B. Trader", "C. Manufacturer", "D. Banker"],
      ans: 1,
      topic: "Trade",
    },
    {
      q: "Which type of trade occurs within a country?",
      options: [
        "A. Import trade",
        "B. Export trade",
        "C. Home trade",
        "D. Entrepot trade",
      ],
      ans: 2,
      topic: "Trade",
    },
    {
      q: "What is the main function of the central bank?",
      options: [
        "A. Accept deposits",
        "B. Issue currency",
        "C. Grant loans",
        "D. Sell insurance",
      ],
      ans: 1,
      topic: "Banking",
    },
    {
      q: "ADVERTISING is an example of:",
      options: [
        "A. Production",
        "B. Aids to trade",
        "C. Direct services",
        "D. Manufacturing",
      ],
      ans: 1,
      topic: "Aids to Trade",
    },
    {
      q: "Which market deals in shares and stocks?",
      options: [
        "A. Commodity market",
        "B. Stock exchange",
        "C. Money market",
        "D. Foreign exchange market",
      ],
      ans: 1,
      topic: "Stock Exchange",
    },
    {
      q: "What does VAT stand for?",
      options: [
        "A. Value Added Tax",
        "B. Variable Added Tax",
        "C. Value Accumulated Tax",
        "D. Various Added Tax",
      ],
      ans: 0,
      topic: "Taxation",
    },
  ],
  economics: [
    {
      q: "What is the basic economic problem?",
      options: ["A. Inflation", "B. Scarcity", "C. Unemployment", "D. Poverty"],
      ans: 1,
      topic: "Basic Concepts",
    },

    {
      q: "Who is the father of Economics?",
      options: [
        "A. Karl Marx",
        "B. Adam Smith",
        "C. John Keynes",
        "D. Alfred Marshall",
      ],
      ans: 1,
      topic: "History of Economic Thought",
    },
    {
      q: "In a capitalist economy, resources are allocated by:",
      options: [
        "A. Government planning",
        "B. Price mechanism",
        "C. Traditional customs",
        "D. Central committee",
      ],
      ans: 1,
      topic: "Economic Systems",
    },
    {
      q: "The economic problem arises due to:",
      options: [
        "A. Unlimited resources",
        "B. Limited resources and unlimited wants",
        "C. Government interference",
        "D. Population decline",
      ],
      ans: 1,
      topic: "Economic Systems",
    },
    {
      q: "Which is not a basic economic question?",
      options: [
        "A. What to produce",
        "B. How to produce",
        "C. When to consume",
        "D. For whom to produce",
      ],
      ans: 2,
      topic: "Economic Systems",
    },
    {
      q: "A mixed economy combines features of:",
      options: [
        "A. Capitalism and socialism",
        "B. Traditional and command",
        "C. Market and traditional",
        "D. Feudal and capitalist",
      ],
      ans: 0,
      topic: "Economic Systems",
    },
    {
      q: "Opportunity cost is best defined as:",
      options: [
        "A. Money cost",
        "B. Real cost",
        "C. Next best alternative foregone",
        "D. Sunk cost",
      ],
      ans: 2,
      topic: "Economic Systems",
    },

    // DEMAND & SUPPLY (7)
    {
      q: "If price elasticity of demand is 2 and price increases by 10%, quantity demanded will:",
      options: [
        "A. Increase by 20%",
        "B. Decrease by 20%",
        "C. Increase by 5%",
        "D. Decrease by 5%",
      ],
      ans: 1,
      topic: "Demand & Supply",
    },
    {
      q: "Giffen goods have:",
      options: [
        "A. Positive income elasticity",
        "B. Negative price elasticity",
        "C. Zero elasticity",
        "D. Unitary elasticity",
      ],
      ans: 1,
      topic: "Demand & Supply",
    },
    {
      q: "A rightward shift in supply curve indicates:",
      options: [
        "A. Decrease in supply",
        "B. Increase in supply",
        "C. Increase in demand",
        "D. Decrease in demand",
      ],
      ans: 1,
      topic: "Demand & Supply",
    },
    {
      q: "Consumer surplus is the difference between:",
      options: [
        "A. Price paid and price willing to pay",
        "B. Total utility and marginal utility",
        "C. Income and expenditure",
        "D. Supply and demand",
      ],
      ans: 0,
      topic: "Demand & Supply",
    },
    {
      q: "If cross elasticity is positive, the goods are:",
      options: [
        "A. Complements",
        "B. Substitutes",
        "C. Independent",
        "D. Inferior",
      ],
      ans: 1,
      topic: "Demand & Supply",
    },
    {
      q: "The law of diminishing marginal utility states that:",
      options: [
        "A. Utility increases continuously",
        "B. Additional utility decreases as consumption increases",
        "C. Utility remains constant",
        "D. Marginal utility equals price",
      ],
      ans: 1,
      topic: "Demand & Supply",
    },
    {
      q: "Equilibrium price is determined where:",
      options: [
        "A. Demand is maximum",
        "B. Supply is maximum",
        "C. Demand equals supply",
        "D. Government fixes price",
      ],
      ans: 2,
      topic: "Demand & Supply",
    },

    // PRODUCTION (6)
    {
      q: "The short run in production is a period where:",
      options: [
        "A. All factors are variable",
        "B. At least one factor is fixed",
        "C. No production occurs",
        "D. All costs are variable",
      ],
      ans: 1,
      topic: "Production",
    },
    {
      q: "Diminishing returns set in when:",
      options: [
        "A. Total product decreases",
        "B. Marginal product decreases",
        "C. Average product increases",
        "D. Fixed factors decrease",
      ],
      ans: 1,
      topic: "Production",
    },
    {
      q: "Economies of scale occur when:",
      options: [
        "A. Costs increase with output",
        "B. Average costs decrease with increased output",
        "C. Output remains constant",
        "D. Firm size decreases",
      ],
      ans: 1,
      topic: "Production",
    },
    {
      q: "Fixed costs are costs that:",
      options: [
        "A. Vary with output",
        "B. Do not vary with output",
        "C. Are paid monthly",
        "D. Include raw materials",
      ],
      ans: 1,
      topic: "Production",
    },
    {
      q: "The marginal cost curve intersects the average cost curve at its:",
      options: [
        "A. Maximum point",
        "B. Minimum point",
        "C. Rising portion",
        "D. Falling portion",
      ],
      ans: 1,
      topic: "Production",
    },
    {
      q: "Returns to scale describe the behavior of output when:",
      options: [
        "A. All inputs change proportionately",
        "B. One input changes",
        "C. Price changes",
        "D. Technology changes",
      ],
      ans: 0,
      topic: "Production",
    },

    // MARKET STRUCTURES (5)
    {
      q: "A firm in perfect competition is a:",
      options: [
        "A. Price maker",
        "B. Price taker",
        "C. Price discriminator",
        "D. Monopolist",
      ],
      ans: 1,
      topic: "Market Structures",
    },
    {
      q: "In monopoly, marginal revenue is:",
      options: [
        "A. Equal to price",
        "B. Greater than price",
        "C. Less than price",
        "D. Unrelated to price",
      ],
      ans: 2,
      topic: "Market Structures",
    },
    {
      q: "The kinked demand curve explains price rigidity in:",
      options: [
        "A. Perfect competition",
        "B. Monopoly",
        "C. Oligopoly",
        "D. Monopolistic competition",
      ],
      ans: 2,
      topic: "Market Structures",
    },
    {
      q: "Product differentiation is a feature of:",
      options: [
        "A. Perfect competition",
        "B. Monopoly",
        "C. Monopolistic competition",
        "D. Oligopoly only",
      ],
      ans: 2,
      topic: "Market Structures",
    },
    {
      q: "A natural monopoly arises due to:",
      options: [
        "A. Government license",
        "B. Economies of scale",
        "C. Patents",
        "D. Control of resources",
      ],
      ans: 1,
      topic: "Market Structures",
    },

    // NATIONAL INCOME (5)
    {
      q: "GDP at factor cost equals GDP at market price minus:",
      options: [
        "A. Depreciation",
        "B. Net indirect taxes",
        "C. Subsidies",
        "D. Exports",
      ],
      ans: 1,
      topic: "National Income",
    },
    {
      q: "The value of intermediate goods is excluded from GDP to avoid:",
      options: [
        "A. Under estimation",
        "B. Double counting",
        "C. Over estimation",
        "D. Deflation",
      ],
      ans: 1,
      topic: "National Income",
    },
    {
      q: "GNP = GDP plus:",
      options: [
        "A. Net indirect taxes",
        "B. Net factor income from abroad",
        "C. Depreciation",
        "D. Subsidies",
      ],
      ans: 1,
      topic: "National Income",
    },
    {
      q: "The circular flow of income shows the relationship between:",
      options: [
        "A. Government and firms",
        "B. Households and firms",
        "C. Banks and government",
        "D. Foreign countries only",
      ],
      ans: 1,
      topic: "National Income",
    },
    {
      q: "Real GDP is GDP adjusted for:",
      options: [
        "A. Population",
        "B. Price changes",
        "C. Exchange rates",
        "D. Interest rates",
      ],
      ans: 1,
      topic: "National Income",
    },

    // MONEY & BANKING (5)
    {
      q: "The velocity of money circulation is associated with:",
      options: ["A. Keynes", "B. Fisher", "C. Friedman", "D. Marx"],
      ans: 1,
      topic: "Money & Banking",
    },
    {
      q: "Fiat money is money that:",
      options: [
        "A. Is backed by gold",
        "B. Is backed by government decree",
        "C. Has intrinsic value",
        "D. Is commodity money",
      ],
      ans: 1,
      topic: "Money & Banking",
    },
    {
      q: "The liquidity trap occurs when:",
      options: [
        "A. Interest rates are high",
        "B. People prefer to hold cash",
        "C. Inflation is high",
        "D. Money supply decreases",
      ],
      ans: 1,
      topic: "Money & Banking",
    },
    {
      q: "Open market operations involve:",
      options: [
        "A. Changing reserve requirements",
        "B. Buying and selling government securities",
        "C. Changing discount rate",
        "D. Printing money",
      ],
      ans: 1,
      topic: "Money & Banking",
    },
    {
      q: "The cash reserve ratio is the ratio of:",
      options: [
        "A. Cash to deposits",
        "B. Reserves to total deposits",
        "C. Loans to deposits",
        "D. Capital to assets",
      ],
      ans: 1,
      topic: "Money & Banking",
    },

    // INTERNATIONAL TRADE (4)
    {
      q: "Comparative advantage is based on:",
      options: [
        "A. Absolute cost differences",
        "B. Opportunity cost differences",
        "C. Labor theory only",
        "D. Capital abundance",
      ],
      ans: 1,
      topic: "International Trade",
    },
    {
      q: "A tariff is a:",
      options: [
        "A. Subsidy on exports",
        "B. Tax on imports",
        "C. Quota on exports",
        "D. Ban on trade",
      ],
      ans: 1,
      topic: "International Trade",
    },
    {
      q: "Devaluation of currency will:",
      options: [
        "A. Reduce exports",
        "B. Increase imports",
        "C. Make exports cheaper",
        "D. Appreciate currency",
      ],
      ans: 2,
      topic: "International Trade",
    },
    {
      q: "The terms of trade are favorable when:",
      options: [
        "A. Import prices rise",
        "B. Export prices rise relative to import prices",
        "C. Trade volume decreases",
        "D. Currency depreciates",
      ],
      ans: 1,
      topic: "International Trade",
    },

    // PUBLIC FINANCE (3)
    {
      q: "Progressive taxation means:",
      options: [
        "A. Same rate for all",
        "B. Higher income pays higher percentage",
        "C. Lower income pays more",
        "D. Flat rate",
      ],
      ans: 1,
      topic: "Public Finance",
    },
    {
      q: "The incidence of a tax refers to:",
      options: [
        "A. Who pays the tax initially",
        "B. Who bears the final burden",
        "C. Tax rate",
        "D. Tax base",
      ],
      ans: 1,
      topic: "Public Finance",
    },
    {
      q: "A budget deficit occurs when:",
      options: [
        "A. Revenue exceeds expenditure",
        "B. Expenditure exceeds revenue",
        "C. Revenue equals expenditure",
        "D. There is no expenditure",
      ],
      ans: 1,
      topic: "Public Finance",
    },
    {
      q: "If demand increases while supply remains constant, price will:",
      options: ["A. Fall", "B. Rise", "C. Remain unchanged", "D. Fluctuate"],
      ans: 1,
      topic: "Supply and Demand",
    },
    {
      q: "GDP stands for:",
      options: [
        "A. Gross Domestic Product",
        "B. General Domestic Product",
        "C. Gross Development Product",
        "D. General Development Product",
      ],
      ans: 0,
      topic: "National Income",
    },
    {
      q: "Which policy is used to control inflation?",
      options: [
        "A. Expansionary policy",
        "B. Contractionary policy",
        "C. Fiscal policy only",
        "D. No policy needed",
      ],
      ans: 1,
      topic: "Monetary Policy",
    },
    {
      q: "Opportunity cost is also known as:",
      options: [
        "A. Real cost",
        "B. Money cost",
        "C. Historical cost",
        "D. Sunk cost",
      ],
      ans: 0,
      topic: "Cost Concepts",
    },
    {
      q: "A market with many buyers and sellers is called:",
      options: [
        "A. Monopoly",
        "B. Oligopoly",
        "C. Perfect competition",
        "D. Duopoly",
      ],
      ans: 2,
      topic: "Market Structure",
    },
    {
      q: "Which bank is called the banker's bank?",
      options: [
        "A. Commercial bank",
        "B. Central bank",
        "C. Merchant bank",
        "D. Development bank",
      ],
      ans: 1,
      topic: "Banking",
    },
  ],
  accounting: [
    {
      q: "The accounting equation is:",
      options: [
        "A. Assets = Liabilities + Capital",
        "B. Assets = Liabilities - Capital",
        "C. Assets + Liabilities = Capital",
        "D. Assets = Capital only",
      ],
      ans: 0,
      topic: "Accounting Basics",
    },
    {
      q: "Which book is used to record credit purchases?",
      options: [
        "A. Sales day book",
        "B. Purchase day book",
        "C. Cash book",
        "D. Journal proper",
      ],
      ans: 1,
      topic: "Subsidiary Books",
    },
    {
      q: "Which accounting concept requires that revenue be recognized when earned, not when cash is received?",
      options: [
        "A. Going concern",
        "B. Accrual concept",
        "C. Consistency",
        "D. Prudence",
      ],
      ans: 1,
      topic: "Accounting Concepts",
    },
    {
      q: "The accounting equation is:",
      options: [
        "A. Assets = Liabilities - Capital",
        "B. Assets = Liabilities + Capital",
        "C. Assets + Liabilities = Capital",
        "D. Assets = Capital - Liabilities",
      ],
      ans: 1,
      topic: "Accounting Concepts",
    },
    {
      q: "Which concept states that a business is separate from its owner?",
      options: [
        "A. Money measurement",
        "B. Business entity",
        "C. Dual aspect",
        "D. Realization",
      ],
      ans: 1,
      topic: "Accounting Concepts",
    },
    {
      q: "Under which concept are assets recorded at their purchase price?",
      options: [
        "A. Historical cost",
        "B. Replacement cost",
        "C. Realizable value",
        "D. Market value",
      ],
      ans: 0,
      topic: "Accounting Concepts",
    },
    {
      q: "Which accounting convention suggests understating rather than overstating profits?",
      options: [
        "A. Consistency",
        "B. Prudence",
        "C. Materiality",
        "D. Matching",
      ],
      ans: 1,
      topic: "Accounting Concepts",
    },
    {
      q: "The going concern concept assumes that a business will:",
      options: [
        "A. Be liquidated soon",
        "B. Continue operating indefinitely",
        "C. Merge with another",
        "D. Change ownership",
      ],
      ans: 1,
      topic: "Accounting Concepts",
    },

    // BOOKS OF ORIGINAL ENTRY (6)
    {
      q: "Where are cash transactions first recorded?",
      options: ["A. Ledger", "B. Cash book", "C. Journal", "D. Trial balance"],
      ans: 1,
      topic: "Books of Entry",
    },
    {
      q: "A debit note is issued when:",
      options: [
        "A. Goods are returned to supplier",
        "B. Goods are returned by customer",
        "C. Payment is made",
        "D. Discount is received",
      ],
      ans: 0,
      topic: "Books of Entry",
    },
    {
      q: "The petty cash book operates on which system?",
      options: [
        "A. Single entry",
        "B. Imprest",
        "C. Double entry",
        "D. Triple entry",
      ],
      ans: 1,
      topic: "Books of Entry",
    },
    {
      q: "Where are credit purchases first recorded?",
      options: [
        "A. Purchases ledger",
        "B. Purchases journal",
        "C. Cash book",
        "D. General ledger",
      ],
      ans: 1,
      topic: "Books of Entry",
    },
    {
      q: "The journal proper is used to record:",
      options: [
        "A. Credit purchases",
        "B. Credit sales",
        "C. Transactions not in other books",
        "D. Cash transactions",
      ],
      ans: 2,
      topic: "Books of Entry",
    },
    {
      q: "A credit note is sent by:",
      options: [
        "A. Buyer to seller",
        "B. Seller to buyer",
        "C. Bank to customer",
        "D. Customer to bank",
      ],
      ans: 1,
      topic: "Books of Entry",
    },

    // TRIAL BALANCE & LEDGERS (5)
    {
      q: "A trial balance is prepared to:",
      options: [
        "A. Calculate profit",
        "B. Check arithmetical accuracy",
        "C. Prepare balance sheet",
        "D. Record transactions",
      ],
      ans: 1,
      topic: "Trial Balance",
    },
    {
      q: "Which error will not affect the trial balance?",
      options: [
        "A. Transposition error",
        "B. Omission of transaction",
        "C. Single entry",
        "D. Wrong amount posted",
      ],
      ans: 1,
      topic: "Trial Balance",
    },
    {
      q: "The sales ledger contains:",
      options: [
        "A. Suppliers' accounts",
        "B. Customers' accounts",
        "C. Asset accounts",
        "D. Expense accounts",
      ],
      ans: 1,
      topic: "Trial Balance",
    },
    {
      q: "A suspense account is opened when:",
      options: [
        "A. Trial balance does not agree",
        "B. Profit is high",
        "C. Loss is made",
        "D. Assets increase",
      ],
      ans: 0,
      topic: "Trial Balance",
    },
    {
      q: "Which account has a normal credit balance?",
      options: ["A. Cash", "B. Purchases", "C. Capital", "D. Rent expense"],
      ans: 2,
      topic: "Trial Balance",
    },

    // FINAL ACCOUNTS (8)
    {
      q: "Cost of goods sold is calculated as:",
      options: [
        "A. Sales - Purchases",
        "B. Opening stock + Purchases - Closing stock",
        "C. Purchases - Sales",
        "D. Closing stock - Opening stock",
      ],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Net profit is calculated in the:",
      options: [
        "A. Trading account",
        "B. Profit and loss account",
        "C. Balance sheet",
        "D. Trial balance",
      ],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Gross profit percentage is calculated as:",
      options: [
        "A. (Gross profit/Cost of sales) × 100",
        "B. (Gross profit/Sales) × 100",
        "C. (Net profit/Sales) × 100",
        "D. (Sales/Cost of sales) × 100",
      ],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Depreciation is provided to:",
      options: [
        "A. Increase profit",
        "B. Allocate cost of asset over useful life",
        "C. Reduce tax only",
        "D. Increase asset value",
      ],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Using straight-line method, calculate annual depreciation: Asset cost ₦100,000, residual value ₦20,000, useful life 4 years.",
      options: ["A. ₦25,000", "B. ₦20,000", "C. ₦15,000", "D. ₦30,000"],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Prepaid expenses are treated in the balance sheet as:",
      options: [
        "A. Current liability",
        "B. Current asset",
        "C. Fixed asset",
        "D. Long-term liability",
      ],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Accrued expenses are:",
      options: [
        "A. Expenses paid in advance",
        "B. Expenses incurred but not paid",
        "C. Expenses paid in cash",
        "D. Prepaid expenses",
      ],
      ans: 1,
      topic: "Final Accounts",
    },
    {
      q: "Working capital is calculated as:",
      options: [
        "A. Fixed assets - Current liabilities",
        "B. Current assets - Current liabilities",
        "C. Total assets - Total liabilities",
        "D. Capital + Liabilities",
      ],
      ans: 1,
      topic: "Final Accounts",
    },

    // BANK RECONCILIATION (3)
    {
      q: "A standing order payment appears in the:",
      options: [
        "A. Cash book first",
        "B. Bank statement first",
        "C. Both simultaneously",
        "D. Neither",
      ],
      ans: 1,
      topic: "Bank Reconciliation",
    },
    {
      q: "Unpresented cheques are:",
      options: [
        "A. Added to cash book balance",
        "B. Deducted from bank statement balance",
        "C. Added to bank statement balance",
        "D. Ignored",
      ],
      ans: 1,
      topic: "Bank Reconciliation",
    },
    {
      q: "A direct debit is recorded in the bank statement before the cash book. This is a:",
      options: [
        "A. Timing difference",
        "B. Error",
        "C. Fraud",
        "D. Correction",
      ],
      ans: 0,
      topic: "Bank Reconciliation",
    },

    // CONTROL ACCOUNTS (3)
    {
      q: "The total of the sales ledger balances should agree with:",
      options: [
        "A. Purchases ledger control account",
        "B. Sales ledger control account",
        "C. Cash book",
        "D. General ledger",
      ],
      ans: 1,
      topic: "Control Accounts",
    },
    {
      q: "A contra entry occurs when:",
      options: [
        "A. A customer is also a supplier",
        "B. Cash is received",
        "C. Goods are purchased",
        "D. Expenses are paid",
      ],
      ans: 0,
      topic: "Control Accounts",
    },
    {
      q: "The balance on the sales ledger control account represents:",
      options: [
        "A. Total creditors",
        "B. Total debtors",
        "C. Total sales",
        "D. Total purchases",
      ],
      ans: 1,
      topic: "Control Accounts",
    },

    // PARTNERSHIP (5)
    {
      q: "In the absence of agreement, profits are shared:",
      options: [
        "A. Equally",
        "B. In capital ratio",
        "C. In effort ratio",
        "D. To active partner only",
      ],
      ans: 0,
      topic: "Partnership",
    },
    {
      q: "Interest on drawings is:",
      options: [
        "A. Credited to current account",
        "B. Debited to current account",
        "C. Ignored",
        "D. Added to capital",
      ],
      ans: 1,
      topic: "Partnership",
    },
    {
      q: "Goodwill is:",
      options: [
        "A. Tangible asset",
        "B. Intangible asset",
        "C. Current asset",
        "D. Liability",
      ],
      ans: 1,
      topic: "Partnership",
    },
    {
      q: "A partner's salary is recorded in:",
      options: [
        "A. Profit and loss appropriation account",
        "B. Trading account",
        "C. Balance sheet only",
        "D. Cash book only",
      ],
      ans: 0,
      topic: "Partnership",
    },
    {
      q: "On admission of a new partner, goodwill is written off in:",
      options: [
        "A. New profit sharing ratio",
        "B. Old profit sharing ratio",
        "C. Sacrifice ratio",
        "D. Gaining ratio",
      ],
      ans: 1,
      topic: "Partnership",
    },

    // COMPANY ACCOUNTS (4)
    {
      q: "Authorized share capital is:",
      options: [
        "A. Shares issued to public",
        "B. Maximum shares company can issue",
        "C. Shares held by directors",
        "D. Paid-up capital",
      ],
      ans: 1,
      topic: "Company Accounts",
    },
    {
      q: "A bonus issue is made from:",
      options: ["A. Share capital", "B. Reserves", "C. Debentures", "C. Loans"],
      ans: 1,
      topic: "Company Accounts",
    },
    {
      q: "Dividend is calculated on:",
      options: [
        "A. Authorized capital",
        "B. Issued capital",
        "C. Called-up capital",
        "D. Paid-up capital",
      ],
      ans: 3,
      topic: "Company Accounts",
    },
    {
      q: "Debenture interest is:",
      options: [
        "A. Appropriation of profit",
        "B. Charge against profit",
        "C. Added to capital",
        "D. Ignored in accounts",
      ],
      ans: 1,
      topic: "Company Accounts",
    },
    {
      q: "Depreciation is charged on:",
      options: [
        "A. Current assets",
        "B. Fixed assets",
        "C. Liabilities",
        "D. Income",
      ],
      ans: 1,
      topic: "Depreciation",
    },
    {
      q: "Gross profit is calculated as:",
      options: [
        "A. Sales - Cost of goods sold",
        "B. Sales + Cost of goods sold",
        "C. Sales - Expenses",
        "D. Sales + Expenses",
      ],
      ans: 0,
      topic: "Final Accounts",
    },
    {
      q: "A trial balance is prepared to:",
      options: [
        "A. Calculate profit",
        "B. Check arithmetical accuracy",
        "C. Prepare balance sheet only",
        "D. Record transactions",
      ],
      ans: 1,
      topic: "Trial Balance",
    },
    {
      q: "Which account has a credit balance?",
      options: [
        "A. Cash account",
        "B. Purchase account",
        "C. Capital account",
        "D. Drawings account",
      ],
      ans: 2,
      topic: "Ledger Accounts",
    },
    {
      q: "Petty cash book is used for:",
      options: [
        "A. Large payments",
        "B. Small payments",
        "C. Credit purchases",
        "D. Sales only",
      ],
      ans: 1,
      topic: "Cash Book",
    },
    {
      q: "Working capital is calculated as:",
      options: [
        "A. Current assets - Current liabilities",
        "B. Fixed assets - Current liabilities",
        "C. Total assets - Total liabilities",
        "D. Capital - Drawings",
      ],
      ans: 0,
      topic: "Financial Statements",
    },
  ],
  government: [
    {
      q: "Government as an institution of the state is defined as:",
      options: [
        "A. The study of politics",
        "B. The agency through which the will of the state is formulated and enforced",
        "C. A political party",
        "D. The military only",
      ],
      ans: 1,
      topic: "Concept of Government",
    },
    {
      q: "Which is NOT a branch of government?",
      options: [
        "A. Executive",
        "B. Legislature",
        "C. Judiciary",
        "D. Military",
      ],
      ans: 3,
      topic: "Separation of Powers",
    },
    {
      q: "Democracy is defined as government:",
      options: [
        "A. By the wealthy",
        "B. Of the people, by the people, for the people",
        "C. By the military",
        "D. By the king",
      ],
      ans: 1,
      topic: "Political Systems",
    },
    {
      q: "The head of government in Nigeria is the:",
      options: [
        "A. Senate President",
        "B. Chief Justice",
        "C. President",
        "D. Speaker",
      ],
      ans: 2,
      topic: "Nigerian Government",
    },
    {
      q: "Which political theory asserts that the state is a product of gradual historical development rather than a deliberate creation?",
      options: [
        "A. Divine Right Theory",
        "B. Social Contract Theory",
        "C. Evolutionary Theory",
        "D. Force Theory",
      ],
      ans: 2,
      topic: "Political Concepts",
    },
    {
      q: "The concept of 'separation of powers' was most systematically developed by:",
      options: [
        "A. Thomas Hobbes",
        "B. John Locke",
        "C. Baron de Montesquieu",
        "D. Jean-Jacques Rousseau",
      ],
      ans: 2,
      topic: "Political Concepts",
    },
    {
      q: "A political system where power is concentrated in the hands of a single individual who rules by decree is known as:",
      options: [
        "A. Democracy",
        "B. Totalitarianism",
        "C. Authoritarianism",
        "D. Monarchy",
      ],
      ans: 2,
      topic: "Political Concepts",
    },
    {
      q: "The doctrine of 'popular sovereignty' implies that:",
      options: [
        "A. Power resides in the monarch",
        "B. Ultimate political authority rests with the people",
        "C. The military controls the state",
        "D. Religious leaders govern society",
      ],
      ans: 1,
      topic: "Political Concepts",
    },
    {
      q: "Which of the following best describes a confederal system of government?",
      options: [
        "A. Power is centralized in the national government",
        "B. Component units are sovereign and delegate limited powers to the center",
        "C. Power is shared equally between national and state governments",
        "D. The national government can abolish component units",
      ],
      ans: 1,
      topic: "Political Concepts",
    },
    {
      q: "The concept of 'political socialization' refers to:",
      options: [
        "A. The process by which political culture is transmitted from one generation to another",
        "B. The formation of political parties",
        "C. The conduct of elections",
        "D. The drafting of constitutions",
      ],
      ans: 0,
      topic: "Political Concepts",
    },
    {
      q: "A system where the executive is responsible to the legislature and can be removed by vote of no confidence is:",
      options: [
        "A. Presidential system",
        "B. Parliamentary system",
        "C. Federal system",
        "D. Unitary system",
      ],
      ans: 1,
      topic: "Political Concepts",
    },
    {
      q: "The theory of 'elite circulation' was propounded by:",
      options: [
        "A. Karl Marx",
        "B. Vilfredo Pareto",
        "C. Max Weber",
        "D. C. Wright Mills",
      ],
      ans: 1,
      topic: "Political Concepts",
    },

    // ==================== CONSTITUTION & CONSTITUTIONALISM (6 Questions) ====================
    {
      q: "An unwritten constitution is characterized by:",
      options: [
        "A. Being codified in a single document",
        "B. Deriving from various sources including conventions and statutes",
        "C. Being rigid and difficult to amend",
        "D. Having a bill of rights explicitly stated",
      ],
      ans: 1,
      topic: "Constitution",
    },
    {
      q: "The principle of constitutionalism requires that:",
      options: [
        "A. The constitution is supreme and government actions must conform to it",
        "B. The military should intervene when necessary",
        "C. Traditional rulers should control the government",
        "D. The president can override the constitution",
      ],
      ans: 0,
      topic: "Constitution",
    },
    {
      q: "Which of the following is NOT a feature of a rigid constitution?",
      options: [
        "A. Special procedures for amendment",
        "B. Stability and permanence",
        "C. Easy adaptability to changing circumstances",
        "D. Protection of fundamental rights",
      ],
      ans: 2,
      topic: "Constitution",
    },
    {
      q: "The 1999 Constitution of Nigeria is:",
      options: [
        "A. Written, rigid, and federal",
        "B. Unwritten, flexible, and unitary",
        "C. Written, flexible, and confederal",
        "D. Unwritten, rigid, and federal",
      ],
      ans: 0,
      topic: "Constitution",
    },
    {
      q: "Constitutional review is important because it:",
      options: [
        "A. Allows the military to take over",
        "B. Enables the constitution to reflect current realities and aspirations",
        "C. Abolishes the judiciary",
        "D. Eliminates political parties",
      ],
      ans: 1,
      topic: "Constitution",
    },
    {
      q: "The doctrine of 'ultra vires' in constitutional law means:",
      options: [
        "A. Acting within one's legal powers",
        "B. Acting beyond one's legal powers",
        "C. Acting with popular consent",
        "D. Acting in emergency situations",
      ],
      ans: 1,
      topic: "Constitution",
    },

    // ==================== SYSTEMS OF GOVERNMENT (6 Questions) ====================
    {
      q: "In a federal system, the residual powers are those powers:",
      options: [
        "A. Explicitly given to the federal government",
        "B. Not allocated by the constitution and usually reserved for the component units",
        "C. Shared between federal and state governments",
        "D. Exercised by the judiciary only",
      ],
      ans: 1,
      topic: "Systems of Government",
    },
    {
      q: "The major distinction between a unitary and federal system lies in:",
      options: [
        "A. The number of political parties allowed",
        "B. The distribution of powers between central and regional governments",
        "C. The method of electing the president",
        "D. The existence of a written constitution",
      ],
      ans: 1,
      topic: "Systems of Government",
    },
    {
      q: "A government where traditional rulers exercise significant political authority alongside modern political institutions is:",
      options: [
        "A. A theocracy",
        "B. A diarchy",
        "C. A gerontocracy",
        "D. An aristocracy",
      ],
      ans: 1,
      topic: "Systems of Government",
    },
    {
      q: "The presidential system differs from the parliamentary system in that:",
      options: [
        "A. The executive is separate from and not accountable to the legislature",
        "B. The executive emerges from and is accountable to the legislature",
        "C. There is no separation of powers",
        "D. The judiciary controls the executive",
      ],
      ans: 0,
      topic: "Systems of Government",
    },
    {
      q: "Devolution of power in a unitary system refers to:",
      options: [
        "A. The transfer of power from central government to lower units without constitutional division",
        "B. The abolition of local governments",
        "C. The centralization of all powers",
        "D. The creation of a federal system",
      ],
      ans: 0,
      topic: "Systems of Government",
    },
    {
      q: "Which country operates a quasi-federal system?",
      options: [
        "A. United States of America",
        "B. Canada",
        "C. India",
        "D. Switzerland",
      ],
      ans: 2,
      topic: "Systems of Government",
    },

    // ==================== POLITICAL PARTIES & ELECTIONS (6 Questions) ====================
    {
      q: "A multi-party system is most likely to emerge in a society with:",
      options: [
        "A. Homogeneous culture and unified elite",
        "B. Deep social cleavages and diverse interests",
        "C. Authoritarian leadership",
        "D. Single religious dominance",
      ],
      ans: 1,
      topic: "Political Parties",
    },
    {
      q: "The 'first-past-the-post' electoral system is also known as:",
      options: [
        "A. Proportional representation",
        "B. Simple majority or plurality system",
        "C. Alternative vote system",
        "D. List system",
      ],
      ans: 1,
      topic: "Political Parties",
    },
    {
      q: "Which of the following is a characteristic of a mass political party?",
      options: [
        "A. Small membership and elite control",
        "B. Large membership, formal organization, and ideological orientation",
        "C. Exclusive focus on winning elections without ideology",
        "D. Control by traditional rulers",
      ],
      ans: 1,
      topic: "Political Parties",
    },
    {
      q: "The primary function of an electoral commission is to:",
      options: [
        "A. Campaign for the ruling party",
        "B. Conduct free and fair elections",
        "C. Appoint the president",
        "D. Dissolve the national assembly",
      ],
      ans: 1,
      topic: "Political Parties",
    },
    {
      q: "A coalition government is formed when:",
      options: [
        "A. One party wins an absolute majority",
        "B. No single party wins a majority and parties combine to form government",
        "C. The military intervenes",
        "D. Traditional rulers appoint ministers",
      ],
      ans: 1,
      topic: "Political Parties",
    },
    {
      q: "The 'spoils system' in politics refers to:",
      options: [
        "A. Distribution of government jobs to political supporters",
        "B. Fair competition in elections",
        "C. Equal representation of all regions",
        "D. Merit-based appointment system",
      ],
      ans: 0,
      topic: "Political Parties",
    },

    // ==================== NIGERIAN GOVERNMENT & POLITICS (8 Questions) ====================
    {
      q: "The 1963 Republican Constitution of Nigeria differed from the 1960 Independence Constitution mainly in that:",
      options: [
        "A. It established a presidential system",
        "B. It removed the Queen as head of state and established a president",
        "C. It created a unitary system",
        "D. It abolished the regions",
      ],
      ans: 1,
      topic: "Nigerian Government",
    },
    {
      q: "The major cause of the 1966 military coup in Nigeria was:",
      options: [
        "A. Foreign invasion",
        "B. Alleged corruption, tribalism, and electoral malpractices",
        "C. Economic prosperity",
        "D. Religious harmony",
      ],
      ans: 1,
      topic: "Nigerian Government",
    },
    {
      q: "The Structural Adjustment Programme (SAP) was introduced in Nigeria in 1986 by:",
      options: [
        "A. The Babangida administration",
        "B. The Obasanjo administration",
        "C. The Buhari administration",
        "D. The Abacha administration",
      ],
      ans: 0,
      topic: "Nigerian Government",
    },
    {
      q: "The principle of federal character in Nigeria is enshrined in:",
      options: [
        "A. Chapter I of the 1999 Constitution",
        "B. Chapter II (Fundamental Objectives and Directive Principles)",
        "C. Chapter IV (Fundamental Rights)",
        "D. Chapter VIII (Federal Capital Territory)",
      ],
      ans: 1,
      topic: "Nigerian Government",
    },
    {
      q: "The Fourth Republic in Nigeria began in:",
      options: ["A. 1996", "B. 1998", "C. 1999", "D. 2000"],
      ans: 2,
      topic: "Nigerian Government",
    },
    {
      q: "The National Assembly of Nigeria consists of:",
      options: [
        "A. The President and the Cabinet",
        "B. The Senate and the House of Representatives",
        "C. The Supreme Court and Federal High Court",
        "D. The Governors and Local Government Chairmen",
      ],
      ans: 1,
      topic: "Nigerian Government",
    },
    {
      q: "The local government reforms of 1976 in Nigeria:",
      options: [
        "A. Abolished local governments",
        "B. Created a uniform single-tier local government system",
        "C. Made local governments subordinate to state governors only",
        "D. Eliminated federal funding for local governments",
      ],
      ans: 1,
      topic: "Nigerian Government",
    },
    {
      q: "The doctrine of 'necessity' was invoked in Nigeria in 2010 to:",
      options: [
        "A. Justify military intervention",
        "B. Allow Vice President Goodluck Jonathan to act as president during President Yar'Adua's illness",
        "C. Dissolve the National Assembly",
        "D. Postpone the general elections",
      ],
      ans: 1,
      topic: "Nigerian Government",
    },

    // ==================== INTERNATIONAL RELATIONS & ORGANIZATIONS (6 Questions) ====================
    {
      q: "The principle of 'non-interference in internal affairs' is a fundamental principle of:",
      options: [
        "A. The United Nations only",
        "B. The African Union",
        "C. The Commonwealth",
        "D. Both B and C",
      ],
      ans: 3,
      topic: "International Relations",
    },
    {
      q: "The 'Responsibility to Protect' (R2P) doctrine in international relations refers to:",
      options: [
        "A. The obligation of states to protect their citizens from mass atrocities",
        "B. The right of powerful nations to invade weaker ones",
        "C. The protection of colonial territories",
        "D. The immunity of heads of state from prosecution",
      ],
      ans: 0,
      topic: "International Relations",
    },
    {
      q: "Which organ of the United Nations has the primary responsibility for maintaining international peace and security?",
      options: [
        "A. The General Assembly",
        "B. The Security Council",
        "C. The International Court of Justice",
        "D. The Secretariat",
      ],
      ans: 1,
      topic: "International Relations",
    },
    {
      q: "The Economic Community of West African States (ECOWAS) was established primarily to:",
      options: [
        "A. Create a military alliance against external aggression",
        "B. Promote economic integration and development in West Africa",
        "C. Establish a single currency for Africa",
        "D. Create a West African federation",
      ],
      ans: 1,
      topic: "International Relations",
    },
    {
      q: "The 'Monroe Doctrine' was a policy of:",
      options: [
        "A. Non-alignment",
        "B. Opposition to European colonialism in the Americas",
        "C. Containment of communism",
        "D. Promotion of free trade",
      ],
      ans: 1,
      topic: "International Relations",
    },
    {
      q: "A state that has permanent membership in the UN Security Council with veto power is:",
      options: ["A. Germany", "B. Japan", "C. France", "D. India"],
      ans: 2,
      topic: "International Relations",
    },
    {
      q: "A constitution is:",
      options: [
        "A. A political party manifesto",
        "B. The fundamental law of the land",
        "C. A military decree",
        "D. An international treaty",
      ],
      ans: 1,
      topic: "Constitution",
    },
    {
      q: "Sovereignty belongs to the people is a principle of:",
      options: [
        "A. Monarchy",
        "B. Democracy",
        "C. Dictatorship",
        "D. Oligarchy",
      ],
      ans: 1,
      topic: "Political Concepts",
    },
    {
      q: "The upper legislative chamber in Nigeria is called:",
      options: [
        "A. House of Representatives",
        "B. Senate",
        "C. Assembly",
        "D. Council",
      ],
      ans: 1,
      topic: "Legislature",
    },
    {
      q: "Citizenship by birth is acquired through:",
      options: [
        "A. Naturalization",
        "B. Registration",
        "C. Being born in a country",
        "D. Marriage only",
      ],
      ans: 2,
      topic: "Citizenship",
    },
  ],
  literature: [
    {
      q: "A play that ends happily is called:",
      options: ["A. Tragedy", "B. Comedy", "C. Tragicomedy", "D. Farce"],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The main character in a story is called:",
      options: ["A. Antagonist", "B. Protagonist", "C. Narrator", "D. Foil"],
      ans: 1,
      topic: "Prose",
    },
    {
      q: "A fourteen-line poem is called:",
      options: ["A. Ode", "B. Sonnet", "C. Elegy", "D. Ballad"],
      ans: 1,
      topic: "Poetry",
    },
    {
      q: "The time and place of a story is its:",
      options: ["A. Plot", "B. Setting", "C. Theme", "D. Conflict"],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "A comparison using 'like' or 'as' is:",
      options: [
        "A. Metaphor",
        "B. Simile",
        "C. Personification",
        "D. Hyperbole",
      ],
      ans: 1,
      topic: "Figures of Speech",
    },
    {
      q: "A tragic hero typically has a:",
      options: [
        "A. Happy ending",
        "B. Tragic flaw (hamartia)",
        "C. Perfect character",
        "D. Minor role",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "Dramatic irony occurs when:",
      options: [
        "A. Characters joke",
        "B. Audience knows more than characters",
        "C. There is no conflict",
        "D. Setting is tragic",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "A sonnet typically has _______ lines.",
      options: ["A. 8", "B. 10", "C. 14", "D. 20"],
      ans: 2,
      topic: "Literary Terms",
    },
    {
      q: "The climax of a play is the point of:",
      options: [
        "A. Introduction",
        "B. Highest tension",
        "C. Resolution",
        "D. Falling action",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "A foil character serves to:",
      options: [
        "A. Provide comic relief",
        "B. Highlight qualities of another character",
        "C. Narrate the story",
        "D. Create setting",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "An elegy is a poem of:",
      options: ["A. Celebration", "B. Mourning", "C. Love", "D. Nature"],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "A metaphor differs from a simile because it:",
      options: [
        "A. Uses 'like' or 'as'",
        "B. Makes direct comparison without 'like' or 'as'",
        "C. Exaggerates",
        "D. Repeats sounds",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "Alliteration is the repetition of:",
      options: [
        "A. Vowel sounds",
        "B. Consonant sounds at word beginnings",
        "C. Whole words",
        "D. Phrases",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "The theme of a literary work is its:",
      options: [
        "A. Plot summary",
        "B. Central idea or message",
        "C. List of characters",
        "D. Setting description",
      ],
      ans: 1,
      topic: "Literary Terms",
    },
    {
      q: "A flashback in narrative technique:",
      options: [
        "A. Predicts future",
        "B. Interrupts present to show past",
        "C. Ends story",
        "D. Introduces characters",
      ],
      ans: 1,
      topic: "Literary Terms",
    },

    // AFRICAN POETRY (10)
    {
      q: "In 'The Panic of Growing Older' by Lenrie Peters, the poet emphasizes:",
      options: [
        "A. Joy of youth",
        "B. Anxiety and uncertainty of aging",
        "C. Importance of wealth",
        "D. Beauty of nature",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "The dominant imagery in 'Piano and Drums' by Gabriel Okara is:",
      options: [
        "A. Love and hatred",
        "B. Traditional vs modern culture",
        "C. War and peace",
        "D. Life and death",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "In 'The Anvil and the Hammer' by Kofi Awoonor, the anvil represents:",
      options: [
        "A. European culture",
        "B. Traditional African culture",
        "C. Modern technology",
        "D. Religious conflict",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "The tone of 'The Dining Table' by Gbanabam Hallowell is:",
      options: [
        "A. Joyful",
        "B. Sorrowful and mournful",
        "C. Humorous",
        "D. Indifferent",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "In 'The Song of the Woman of My Land' by Oumar Farouk Sesay, the woman symbolizes:",
      options: [
        "A. Individual beauty",
        "B. The poet's homeland/Africa",
        "C. Romantic love",
        "D. Motherhood only",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "The rhyme scheme of a Shakespearean sonnet is:",
      options: [
        "A. ABAB CDCD EFEF GG",
        "B. ABBA ABBA CDE CDE",
        "C. ABAB BCBC CDCD EE",
        "D. AABB CCDD EEFF GG",
      ],
      ans: 0,
      topic: "African Poetry",
    },
    {
      q: "In 'Raider of the Treasure Trove' by Lade Wosornu, the 'treasure' refers to:",
      options: [
        "A. Gold and silver",
        "B. Positive virtues and good character",
        "C. Hidden money",
        "D. Stolen goods",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "The poem 'A Government Driver on His Retirement' by Onu Chibuikem is:",
      options: [
        "A. A celebration",
        "B. Ironic and tragic",
        "C. Comic",
        "D. Romantic",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "In 'The Leader and the Led' by Niyi Osundare, the poem advocates for:",
      options: [
        "A. Dictatorship",
        "B. Democratic leadership",
        "C. Military rule",
        "D. Monarchy",
      ],
      ans: 1,
      topic: "African Poetry",
    },
    {
      q: "The diction in 'The Grieved Lands' by Agostinho Neto reflects:",
      options: [
        "A. Joy",
        "B. Pain of colonialism and struggle",
        "C. Love",
        "D. Nature's beauty",
      ],
      ans: 1,
      topic: "African Poetry",
    },

    // NON-AFRICAN POETRY (10)
    {
      q: "In 'The Good-Morrow' by John Donne, the poet celebrates:",
      options: [
        "A. War",
        "B. Spiritual love and awakening",
        "C. Nature",
        "D. Death",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "The central theme of 'Death Be Not Proud' by John Donne is:",
      options: [
        "A. Fear of death",
        "B. Death is not powerful/immortality of soul",
        "C. Celebration of death",
        "D. Physical decay",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "In 'Binsey Poplars' by Gerard Manley Hopkins, the poet laments:",
      options: [
        "A. Loss of trees/nature's destruction",
        "B. Death of friend",
        "C. War damage",
        "D. Economic poverty",
      ],
      ans: 0,
      topic: "Non-African Poetry",
    },
    {
      q: "The persona in 'The Soul's Errand' by Sir Walter Raleigh is:",
      options: [
        "A. A soldier",
        "B. The soul leaving the body",
        "C. A lover",
        "D. A king",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "In 'The Pulley' by George Herbert, God withholds which gift?",
      options: ["A. Strength", "B. Rest/inner peace", "C. Wisdom", "D. Beauty"],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "The rhyme scheme of 'Crossing the Bar' by Alfred Tennyson is:",
      options: [
        "A. ABAB CDCD",
        "B. ABBA CDDC",
        "C. AABB CCDD",
        "D. Free verse",
      ],
      ans: 0,
      topic: "Non-African Poetry",
    },
    {
      q: "In 'The School Boy' by William Blake, the boy represents:",
      options: [
        "A. Joy of learning",
        "B. Oppression and loss of freedom",
        "C. Teacher's pet",
        "D. Academic excellence",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "The tone of 'Do Not Go Gentle into That Good Night' by Dylan Thomas is:",
      options: [
        "A. Calm acceptance",
        "B. Urgent and defiant",
        "C. Joyful",
        "D. Indifferent",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "In 'The Journey of the Magi' by T.S. Eliot, the journey represents:",
      options: [
        "A. Physical travel only",
        "B. Spiritual conversion and difficulty",
        "C. Economic migration",
        "D. Political exile",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },
    {
      q: "The poem 'The Nymph's Reply to the Shepherd' by Sir Walter Raleigh is a:",
      options: [
        "A. Acceptance of love",
        "B. Rejection of idealized love",
        "C. Celebration of nature",
        "D. War poem",
      ],
      ans: 1,
      topic: "Non-African Poetry",
    },

    // DRAMA (10)
    {
      q: "In 'Let Me Die Alone' by John K. Kargbo, the protagonist's tragic flaw is:",
      options: [
        "A. Cowardice",
        "B. Excessive pride and ambition",
        "C. Laziness",
        "D. Generosity",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The setting of 'The Lion and the Jewel' by Wole Soyinka is:",
      options: [
        "A. Urban city",
        "B. Ilujinle village",
        "C. Foreign country",
        "D. School",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "In 'The Lion and the Jewel', Baroka represents:",
      options: [
        "A. Modernity",
        "B. Traditional values and cunning",
        "C. Youth",
        "D. Education",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The conflict in 'The Lion and the Jewel' is between:",
      options: [
        "A. Two women",
        "B. Tradition and modernity",
        "C. Two villages",
        "D. Father and son",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "In 'Let Me Die Alone', the theme of betrayal is shown through:",
      options: [
        "A. Friendship",
        "B. Political conspiracy",
        "C. Family love",
        "D. Economic partnership",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "Sidi's choice at the end of 'The Lion and the Jewel' demonstrates:",
      options: [
        "A. Triumph of modernity",
        "B. Complexity of choice between tradition and modernity",
        "C. Rejection of marriage",
        "D. Hatred for Baroka",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The character of Lakunle in 'The Lion and the Jewel' represents:",
      options: [
        "A. Traditional chief",
        "B. Western-educated teacher",
        "C. Farmer",
        "D. Trader",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "In 'Let Me Die Alone', the title suggests:",
      options: [
        "A. Joyful death",
        "B. Isolation and tragic end",
        "C. Group suicide",
        "D. Natural death",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The use of Yoruba cultural elements in 'The Lion and the Jewel' is an example of:",
      options: [
        "A. Cultural imperialism",
        "B. Cultural nationalism",
        "C. Westernization",
        "D. Globalization",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The dramatic irony in 'The Lion and the Jewel' occurs when:",
      options: [
        "A. Sidi knows Baroka's plan",
        "B. Audience knows Baroka's cunning but Sidi doesn't",
        "C. Lakunle wins",
        "D. Baroka loses",
      ],
      ans: 1,
      topic: "Drama",
    },
    {
      q: "The central idea of a work is its:",
      options: ["A. Plot", "B. Theme", "C. Character", "D. Style"],
      ans: 1,
      topic: "Literary Analysis",
    },
    {
      q: "A story with animal characters that teach moral lessons is:",
      options: ["A. Legend", "B. Fable", "C. Myth", "D. Epic"],
      ans: 1,
      topic: "Literary Genres",
    },
    {
      q: "The voice telling the story is the:",
      options: ["A. Character", "B. Narrator", "C. Author", "D. Audience"],
      ans: 1,
      topic: "Point of View",
    },
  ],
  crs: [
    {
      q: "According to Genesis, God created the world in how many days?",
      options: ["A. 5 days", "B. 6 days", "C. 7 days", "D. 8 days"],
      ans: 1,
      topic: "Creation",
    },
    {
      q: "Who led the Israelites out of Egypt?",
      options: ["A. Abraham", "B. Moses", "C. David", "D. Solomon"],
      ans: 1,
      topic: "Old Testament",
    },
    {
      q: "The first five books of the Bible are called:",
      options: ["A. Prophets", "B. Pentateuch", "C. Psalms", "D. Gospels"],
      ans: 1,
      topic: "Bible Structure",
    },
    {
      q: "Jesus was baptized in the river:",
      options: ["A. Nile", "B. Jordan", "C. Euphrates", "D. Tigris"],
      ans: 1,
      topic: "Life of Jesus",
    },
    {
      q: "The Holy Spirit descended on the disciples during:",
      options: ["A. Passover", "B. Pentecost", "C. Sabbath", "D. Tabernacles"],
      ans: 1,
      topic: "Acts of the Apostles",
    },
    {
      q: "Who betrayed Jesus?",
      options: ["A. Peter", "B. Judas Iscariot", "C. Thomas", "D. John"],
      ans: 1,
      topic: "Passion of Christ",
    },
    {
      q: "On which day did God create light according to Genesis 1?",
      options: [
        "A. First day",
        "B. Second day",
        "C. Third day",
        "D. Fourth day",
      ],
      ans: 0,
      topic: "Creation",
    },
    {
      q: "The serpent in Genesis 3 is identified with:",
      options: [
        "A. Wisdom",
        "B. Deception and Satan",
        "C. Healing",
        "D. Protection",
      ],
      ans: 1,
      topic: "Creation",
    },
    {
      q: "The consequence of Adam and Eve's disobedience included:",
      options: [
        "A. Immediate death",
        "B. Loss of immortality and paradise",
        "C. Nothing changed",
        "D. They became gods",
      ],
      ans: 1,
      topic: "Creation",
    },
    {
      q: "The tree of knowledge of good and evil was forbidden because:",
      options: [
        "A. It was poisonous",
        "B. Eating it would bring death and independence from God",
        "C. It had no fruit",
        "D. It was too high",
      ],
      ans: 1,
      topic: "Creation",
    },
    {
      q: "God's question 'Where are you?' to Adam was primarily:",
      options: [
        "A. For information",
        "B. To call Adam to accountability",
        "C. To punish immediately",
        "D. To abandon them",
      ],
      ans: 1,
      topic: "Creation",
    },

    // PATRIARCHS (6)
    {
      q: "Abraham's original name was:",
      options: ["A. Isaac", "B. Abram", "C. Jacob", "D. Joseph"],
      ans: 1,
      topic: "Patriarchs",
    },
    {
      q: "The sign of God's covenant with Abraham was:",
      options: ["A. Rainbow", "B. Circumcision", "C. Sabbath", "D. Passover"],
      ans: 1,
      topic: "Patriarchs",
    },
    {
      q: "Jacob's name was changed to Israel after:",
      options: [
        "A. His birth",
        "B. Wrestling with God/angel",
        "C. Meeting Esau",
        "D. Going to Egypt",
      ],
      ans: 1,
      topic: "Patriarchs",
    },
    {
      q: "Joseph was sold by his brothers for _______ pieces of silver.",
      options: ["A. 10", "B. 20", "C. 30", "D. 40"],
      ans: 1,
      topic: "Patriarchs",
    },
    {
      q: "The Abrahamic covenant promised:",
      options: [
        "A. Wealth only",
        "B. Land, descendants, and blessing to nations",
        "C. Kingship only",
        "D. Eternal life immediately",
      ],
      ans: 1,
      topic: "Patriarchs",
    },
    {
      q: "Isaac was almost sacrificed on:",
      options: ["A. Sinai", "B. Moriah", "C. Zion", "D. Carmel"],
      ans: 1,
      topic: "Patriarchs",
    },

    // EXODUS & LAW (6)
    {
      q: "The Passover lamb's blood was put on:",
      options: [
        "A. The ground",
        "B. Doorposts and lintel",
        "C. The altar",
        "D. The people",
      ],
      ans: 1,
      topic: "Exodus",
    },
    {
      q: "The Ten Commandments were given on:",
      options: [
        "A. Mount Zion",
        "B. Mount Sinai",
        "C. Mount Carmel",
        "D. Mount Tabor",
      ],
      ans: 1,
      topic: "Exodus",
    },
    {
      q: "Moses fled Egypt after:",
      options: [
        "A. Killing an Egyptian",
        "B. Stealing",
        "C. Disobeying Pharaoh",
        "D. Lying",
      ],
      ans: 0,
      topic: "Exodus",
    },
    {
      q: "The golden calf was made while Moses was:",
      options: [
        "A. Sleeping",
        "B. On the mountain with God",
        "C. In Egypt",
        "D. Dead",
      ],
      ans: 1,
      topic: "Exodus",
    },
    {
      q: "Manna from heaven was:",
      options: ["A. Meat", "B. Bread-like food", "C. Fruit", "D. Wine"],
      ans: 1,
      topic: "Exodus",
    },
    {
      q: "The Sabbath was established to commemorate:",
      options: [
        "A. Creation",
        "B. Exodus from Egypt",
        "C. Giving of law",
        "D. Entry to Canaan",
      ],
      ans: 0,
      topic: "Exodus",
    },

    // KINGS & PROPHETS (6)
    {
      q: "David committed adultery with:",
      options: ["A. Ruth", "B. Bathsheba", "C. Esther", "D. Deborah"],
      ans: 1,
      topic: "Kings & Prophets",
    },
    {
      q: "Solomon's wisdom was demonstrated in the judgment of:",
      options: [
        "A. Two brothers",
        "B. Two prostitutes and one baby",
        "C. Two kings",
        "D. Two priests",
      ],
      ans: 1,
      topic: "Kings & Prophets",
    },
    {
      q: "Elijah defeated the prophets of Baal on:",
      options: [
        "A. Mount Sinai",
        "B. Mount Carmel",
        "C. Mount Zion",
        "D. Mount Tabor",
      ],
      ans: 1,
      topic: "Kings & Prophets",
    },
    {
      q: "Isaiah's vision in the temple concerned:",
      options: [
        "A. His death",
        "B. His call and God's holiness",
        "C. Building the temple",
        "D. War strategy",
      ],
      ans: 1,
      topic: "Kings & Prophets",
    },
    {
      q: "Jeremiah was known as the:",
      options: [
        "A. Prophet of hope",
        "B. Weeping prophet",
        "C. Prophet of joy",
        "D. Warrior prophet",
      ],
      ans: 1,
      topic: "Kings & Prophets",
    },
    {
      q: "The division of Israel into two kingdoms occurred after the reign of:",
      options: ["A. David", "B. Solomon", "C. Saul", "D. Rehoboam"],
      ans: 1,
      topic: "Kings & Prophets",
    },

    // LIFE OF JESUS (8)
    {
      q: "Jesus was baptized in the river:",
      options: ["A. Nile", "B. Jordan", "C. Euphrates", "D. Tigris"],
      ans: 1,
      topic: "Life of Jesus",
    },
    {
      q: "The first miracle of Jesus was at:",
      options: [
        "A. Jerusalem",
        "B. Cana (wedding)",
        "C. Nazareth",
        "D. Capernaum",
      ],
      ans: 1,
      topic: "Life of Jesus",
    },
    {
      q: "The Sermon on the Mount is found in:",
      options: ["A. Matthew 5-7", "B. Luke 15", "C. John 3", "D. Mark 10"],
      ans: 0,
      topic: "Life of Jesus",
    },
    {
      q: "Jesus raised Lazarus from the dead after:",
      options: ["A. One day", "B. Two days", "C. Three days", "D. Four days"],
      ans: 3,
      topic: "Life of Jesus",
    },
    {
      q: "The transfiguration took place on:",
      options: [
        "A. Mount Sinai",
        "B. Mount Tabor",
        "C. Mount of Olives",
        "D. Mount Carmel",
      ],
      ans: 1,
      topic: "Life of Jesus",
    },
    {
      q: "Jesus' entry into Jerusalem is called:",
      options: [
        "A. Ascension",
        "B. Triumphal entry/Palm Sunday",
        "C. Transfiguration",
        "D. Pentecost",
      ],
      ans: 1,
      topic: "Life of Jesus",
    },
    {
      q: "The Last Supper was a:",
      options: [
        "A. Wedding feast",
        "B. Passover meal",
        "C. Birthday celebration",
        "D. Harvest festival",
      ],
      ans: 1,
      topic: "Life of Jesus",
    },
    {
      q: "Jesus was crucified at:",
      options: [
        "A. Bethlehem",
        "B. Golgotha/Calvary",
        "C. Nazareth",
        "D. Jericho",
      ],
      ans: 1,
      topic: "Life of Jesus",
    },

    // EARLY CHURCH & PAUL (5)
    {
      q: "The Holy Spirit came upon the disciples at:",
      options: ["A. Christmas", "B. Pentecost", "C. Easter", "D. Passover"],
      ans: 1,
      topic: "Early Church",
    },
    {
      q: "Paul was converted on the road to:",
      options: ["A. Rome", "B. Damascus", "C. Jerusalem", "D. Antioch"],
      ans: 1,
      topic: "Early Church",
    },
    {
      q: "The first Christian martyr was:",
      options: ["A. Peter", "B. Stephen", "C. Paul", "D. James"],
      ans: 1,
      topic: "Early Church",
    },
    {
      q: "Paul's missionary journeys were primarily to:",
      options: [
        "A. Africa",
        "B. Asia Minor and Europe",
        "C. India",
        "D. China",
      ],
      ans: 1,
      topic: "Early Church",
    },
    {
      q: "The Jerusalem Council decided that Gentile converts need not be:",
      options: ["A. Baptized", "B. Circumcised", "C. Pray", "D. Give alms"],
      ans: 1,
      topic: "Early Church",
    },

    // CHRISTIAN ETHICS (4)
    {
      q: "The Golden Rule states:",
      options: [
        "A. Love God only",
        "B. Do to others as you would have them do to you",
        "C. Accumulate wealth",
        "D. Avoid all people",
      ],
      ans: 1,
      topic: "Christian Ethics",
    },
    {
      q: "The fruit of the Spirit includes all except:",
      options: ["A. Love", "B. Joy", "C. Hatred", "D. Peace"],
      ans: 2,
      topic: "Christian Ethics",
    },
    {
      q: "Jesus' teaching on divorce is based on:",
      options: [
        "A. Moses' permission",
        "B. Original creation intent",
        "C. Roman law",
        "D. Greek custom",
      ],
      ans: 1,
      topic: "Christian Ethics",
    },
    {
      q: "The greatest commandment is to:",
      options: [
        "A. Keep Sabbath",
        "B. Love God and neighbor",
        "C. Pay tithe",
        "D. Build churches",
      ],
      ans: 1,
      topic: "Christian Ethics",
    },
    {
      q: "The greatest commandment is to:",
      options: [
        "A. Keep the Sabbath",
        "B. Love God and neighbor",
        "C. Pay tithes",
        "D. Fast regularly",
      ],
      ans: 1,
      topic: "Christian Ethics",
    },
    {
      q: "Paul was converted on the road to:",
      options: ["A. Jerusalem", "B. Damascus", "C. Rome", "D. Antioch"],
      ans: 1,
      topic: "Paul's Ministry",
    },
  ],
};

// Global State
let candidateName = "";
let selectedSubjects = ["english"];
let currentSubjectIndex = 0;
let currentQuestionIndex = 0;
let examData = {};
let timerInterval;
let timeRemaining = 7200;

// Initialize
function init() {
  renderSubjectSelection();
}

// Render Subject Selection Grid
function renderSubjectSelection() {
  const grid = document.getElementById("subjectGrid");
  grid.innerHTML = subjects
    .slice(1)
    .map(
      (sub) => `
                <div onclick="toggleSubject('${sub.id}')" 
                    class="subject-card cursor-pointer bg-white rounded-xl p-6 border-2 transition ${selectedSubjects.includes(sub.id) ? "border-blue-500 bg-blue-50" : "border-gray-200"}"
                    id="card-${sub.id}">
                    <h3 class="font-bold text-lg ${selectedSubjects.includes(sub.id) ? "text-blue-700" : "text-gray-800"}">${sub.name}</h3>
                    <p class="text-sm text-gray-500 mt-1">40 Questions</p>
                    ${selectedSubjects.includes(sub.id) ? '<div class="mt-2 text-blue-600 font-semibold">✓ Selected</div>' : ""}
                </div>
            `,
    )
    .join("");
  updateSelectionCount();
}

// Toggle Subject Selection
function toggleSubject(id) {
  if (selectedSubjects.includes(id)) {
    selectedSubjects = selectedSubjects.filter((s) => s !== id);
  } else if (selectedSubjects.length < 4) {
    selectedSubjects.push(id);
  }
  renderSubjectSelection();
}

// Update Selection Count
function updateSelectionCount() {
  const count = selectedSubjects.length - 1;
  document.getElementById("selectedCount").textContent = `${count}/3 selected`;
  const btn = document.getElementById("startExamBtn");
  const warning = document.getElementById("selectionWarning");

  if (count === 3) {
    btn.disabled = false;
    btn.classList.remove("bg-gray-400", "cursor-not-allowed");
    btn.classList.add(
      "bg-gradient-to-r",
      "from-blue-600",
      "to-purple-600",
      "hover:opacity-90",
    );
    warning.style.display = "none";
  } else {
    btn.disabled = true;
    btn.classList.add("bg-gray-400", "cursor-not-allowed");
    btn.classList.remove(
      "bg-gradient-to-r",
      "from-blue-600",
      "to-purple-600",
      "hover:opacity-90",
    );
    warning.style.display = "block";
  }
}

// Start Registration
function startRegistration() {
  const name = document.getElementById("candidateName").value.trim();
  if (!name) {
    alert("Please enter your name");
    return;
  }
  candidateName = name;
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("subjectScreen").classList.remove("hidden");
  init();
}

// Initialize Exam Data
function initializeExamData() {
  examData = {};
  selectedSubjects.forEach((subId) => {
    const sub = subjects.find((s) => s.id === subId);
    const bank = questionBanks[subId] || questionBanks["english"];
    const shuffled = [...bank].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, sub.questions);

    examData[subId] = {
      name: sub.name,
      totalQuestions: sub.questions,
      questions: selected.map((q, idx) => ({
        ...q,
        id: idx,
        userAnswer: null,
        visited: false,
        marked: false,
      })),
      currentQuestion: 0,
    };
  });
}

// Start Exam
function startExam() {
  initializeExamData();
  document.getElementById("subjectScreen").classList.add("hidden");
  document.getElementById("examScreen").classList.remove("hidden");
  document.getElementById("examCandidateName").textContent = candidateName;

  currentSubjectIndex = 0;
  currentQuestionIndex = 0;

  renderSubjectTabs();
  loadQuestion();
  startTimer();
}

// Render Subject Tabs
function renderSubjectTabs() {
  const container = document.getElementById("subjectTabs");
  container.innerHTML = selectedSubjects
    .map((subId, idx) => {
      const sub = subjects.find((s) => s.id === subId);
      const isActive = idx === currentSubjectIndex;
      return `
                    <button onclick="switchSubject(${idx})" 
                        class="px-4 py-2 rounded-lg text-sm font-medium transition ${isActive ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}">
                        ${sub.name}
                    </button>
                `;
    })
    .join("");
}

// Switch Subject
function switchSubject(index) {
  examData[selectedSubjects[currentSubjectIndex]].currentQuestion =
    currentQuestionIndex;
  currentSubjectIndex = index;
  currentQuestionIndex = examData[selectedSubjects[index]].currentQuestion;
  renderSubjectTabs();
  loadQuestion();
}

// Load Question
function loadQuestion() {
  const subId = selectedSubjects[currentSubjectIndex];
  const subData = examData[subId];
  const question = subData.questions[currentQuestionIndex];

  question.visited = true;

  document.getElementById("currentSubjectDisplay").textContent = subData.name;
  document.getElementById("subjectProgress").textContent = subData.name;
  document.getElementById("progressText").textContent =
    `Question ${currentQuestionIndex + 1} of ${subData.totalQuestions}`;
  document.getElementById("progressBar").style.width =
    `${((currentQuestionIndex + 1) / subData.totalQuestions) * 100}%`;

  const container = document.getElementById("questionContainer");
  container.innerHTML = `
                <div class="mb-4">
                    <span class="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">${question.topic}</span>
                </div>
                <h3 class="text-xl font-semibold text-gray-800 mb-6">${currentQuestionIndex + 1}. ${question.q}</h3>
                <div class="space-y-3">
                    ${question.options
                      .map(
                        (opt, idx) => `
                        <label class="option flex items-center p-4 border-2 rounded-xl cursor-pointer transition ${question.userAnswer === idx ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-300"}">
                            <input type="radio" name="answer" value="${idx}" ${question.userAnswer === idx ? "checked" : ""} 
                                onchange="selectAnswer(${idx})" class="w-5 h-5 text-blue-600">
                            <span class="ml-3 text-gray-700">${opt}</span>
                        </label>
                    `,
                      )
                      .join("")}
                </div>
            `;

  document.getElementById("prevBtn").disabled =
    currentQuestionIndex === 0 && currentSubjectIndex === 0;
  document.getElementById("prevBtn").style.opacity =
    currentQuestionIndex === 0 && currentSubjectIndex === 0 ? "0.5" : "1";

  const isLast =
    currentSubjectIndex === selectedSubjects.length - 1 &&
    currentQuestionIndex === subData.totalQuestions - 1;
  document.getElementById("nextBtn").textContent = isLast ? "Finish" : "Next →";

  renderPalette();
}

// Select Answer
function selectAnswer(optionIndex) {
  const subId = selectedSubjects[currentSubjectIndex];
  examData[subId].questions[currentQuestionIndex].userAnswer = optionIndex;
  renderPalette();
}

// Navigation
function nextQuestion() {
  const subId = selectedSubjects[currentSubjectIndex];
  const subData = examData[subId];

  if (currentQuestionIndex < subData.totalQuestions - 1) {
    currentQuestionIndex++;
    loadQuestion();
  } else if (currentSubjectIndex < selectedSubjects.length - 1) {
    examData[subId].currentQuestion = currentQuestionIndex;
    currentSubjectIndex++;
    currentQuestionIndex = 0;
    renderSubjectTabs();
    loadQuestion();
  } else {
    submitExam();
  }
}

function previousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    loadQuestion();
  } else if (currentSubjectIndex > 0) {
    examData[selectedSubjects[currentSubjectIndex]].currentQuestion =
      currentQuestionIndex;
    currentSubjectIndex--;
    currentQuestionIndex =
      examData[selectedSubjects[currentSubjectIndex]].totalQuestions - 1;
    renderSubjectTabs();
    loadQuestion();
  }
}

// Mark for Review
function markForReview() {
  const subId = selectedSubjects[currentSubjectIndex];
  examData[subId].questions[currentQuestionIndex].marked =
    !examData[subId].questions[currentQuestionIndex].marked;
  renderPalette();
}

// Render Question Palette
function renderPalette() {
  const subId = selectedSubjects[currentSubjectIndex];
  const subData = examData[subId];
  const container = document.getElementById("questionPalette");

  container.innerHTML = subData.questions
    .map((q, idx) => {
      let statusClass = "not-visited";
      if (idx === currentQuestionIndex) statusClass = "current";
      else if (q.marked) statusClass = "marked";
      else if (q.userAnswer !== null) statusClass = "answered";

      return `
                    <button onclick="jumpToQuestion(${idx})" 
                        class="question-nav-btn w-10 h-10 rounded-lg border-2 font-semibold text-sm ${statusClass}">
                        ${idx + 1}
                    </button>
                `;
    })
    .join("");
}

// Jump to Question
function jumpToQuestion(index) {
  currentQuestionIndex = index;
  loadQuestion();
}

// Timer
function startTimer() {
  timerInterval = setInterval(() => {
    timeRemaining--;
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      submitExam();
      return;
    }

    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;

    document.getElementById("timer").textContent =
      `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeRemaining < 300) {
      document.getElementById("timer").classList.add("text-red-600");
    }
  }, 1000);
}

// Calculator
function toggleCalculator() {
  const modal = document.getElementById("calculatorModal");
  modal.classList.toggle("hidden");
}

let calcExpression = "";
function appendCalc(val) {
  calcExpression += val;
  document.getElementById("calcDisplay").value = calcExpression;
}
function clearCalc() {
  calcExpression = "";
  document.getElementById("calcDisplay").value = "";
}
function deleteCalc() {
  calcExpression = calcExpression.slice(0, -1);
  document.getElementById("calcDisplay").value = calcExpression;
}
function calculate() {
  try {
    calcExpression = eval(calcExpression).toString();
    document.getElementById("calcDisplay").value = calcExpression;
  } catch {
    document.getElementById("calcDisplay").value = "Error";
    calcExpression = "";
  }
}

// Submit Exam
function submitExam() {
  if (!confirm("Are you sure you want to submit your exam?")) return;

  clearInterval(timerInterval);

  let totalScore = 0;
  const breakdown = [];

  selectedSubjects.forEach((subId) => {
    const subData = examData[subId];
    let correct = 0;
    subData.questions.forEach((q) => {
      if (q.userAnswer === q.ans) correct++;
    });

    const score = Math.round(
      (correct / subData.totalQuestions) * (subId === "english" ? 100 : 100),
    );
    totalScore += score;

    breakdown.push({
      name: subData.name,
      correct: correct,
      total: subData.totalQuestions,
      score: score,
    });
  });

  document.getElementById("examScreen").classList.add("hidden");
  document.getElementById("resultsScreen").classList.remove("hidden");
  document.getElementById("resultName").textContent = candidateName;
  document.getElementById("totalScore").textContent = totalScore;
  document.getElementById("percentage").textContent =
    Math.round((totalScore / 400) * 100) + "%";

  document.getElementById("subjectBreakdown").innerHTML = breakdown
    .map(
      (b) => `
                <div class="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span class="font-medium">${b.name}</span>
                    <div class="text-right">
                        <span class="font-bold text-blue-600">${b.correct}/${b.total}</span>
                        <span class="text-sm text-gray-500 ml-2">(${b.score} pts)</span>
                    </div>
                </div>
            `,
    )
    .join("");
}

// Review Exam
function reviewExam() {
  document.getElementById("resultsScreen").classList.add("hidden");
  document.getElementById("reviewScreen").classList.remove("hidden");

  const container = document.getElementById("reviewContent");
  let html = "";

  selectedSubjects.forEach((subId) => {
    const subData = examData[subId];
    html += `<h3 class="text-xl font-bold text-gray-800 mb-4">${subData.name}</h3>`;

    subData.questions.forEach((q, idx) => {
      const isCorrect = q.userAnswer === q.ans;

      html += `
                        <div class="bg-white rounded-xl shadow p-6 mb-4 border-l-4 ${isCorrect ? "border-green-500" : "border-red-500"}">
                            <div class="flex justify-between items-start mb-3">
                                <span class="font-semibold text-gray-700">Question ${idx + 1}</span>
                                <span class="px-3 py-1 rounded-full text-sm ${isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}">
                                    ${isCorrect ? "✓ Correct" : q.userAnswer === null ? "⚠ Not Answered" : "✗ Wrong"}
                                </span>
                            </div>
                            <p class="text-gray-800 mb-4">${q.q}</p>
                            <div class="space-y-2">
                                ${q.options
                                  .map((opt, optIdx) => {
                                    let classes = "p-3 rounded-lg ";
                                    if (optIdx === q.ans)
                                      classes +=
                                        "bg-green-100 border-2 border-green-500";
                                    else if (
                                      optIdx === q.userAnswer &&
                                      optIdx !== q.ans
                                    )
                                      classes +=
                                        "bg-red-100 border-2 border-red-500";
                                    else classes += "bg-gray-50";
                                    return `<div class="${classes}">${opt} ${optIdx === q.ans ? "✓ (Correct)" : ""}</div>`;
                                  })
                                  .join("")}
                            </div>
                        </div>
                    `;
    });
  });

  container.innerHTML = html;
}

function backToResults() {
  document.getElementById("reviewScreen").classList.add("hidden");
  document.getElementById("resultsScreen").classList.remove("hidden");
}

function restartExam() {
  location.reload();
}

// Close calculator on outside click
document
  .getElementById("calculatorModal")
  .addEventListener("click", function (e) {
    if (e.target === this) toggleCalculator();
  });
