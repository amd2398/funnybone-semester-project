export type HumorStyle =
  | 'sarcastic'
  | 'relatable'
  | 'absurd'
  | 'wordplay'
  | 'dark'
  | 'wholesome'
  | 'general'

type HumorRule = {
  style: HumorStyle
  patterns: RegExp[]
}

const humorRules: HumorRule[] = [
  {
    style: 'sarcastic',
    patterns: [
      /\b(oh great|yeah right|as if|just what i needed)\b/,
      /\b(love that for me|how wonderful|thanks a lot)\b/,
      /\b(what could possibly go wrong|of course this happens)\b/,
      /\b(totally fine|said no one ever)\b/,
      /\b(just perfect|great idea|so helpful)\b/,
      /\b(what a surprise|couldn't be better)\b/,
    ],
  },
  {
    style: 'relatable',
    patterns: [
      /\b(me when|me after|me realizing|me trying|me pretending)\b/,
      /\b(that moment|my life|every time|when you|when i)\b/,
      /\b(exams?|midterms?|finals?|studying|studied|homework)\b/,
      /\b(professors?|lectures?|assignments?|deadlines?|syllabus)\b/,
      /\b(college|classes|class average|course evaluations?)\b/,
      /\b(interviews?|internships?|job applications?|rejected)\b/,
      /\b(dining points|meal plans?|roommates?|dorms?)\b/,
      /\b(monday|sleep schedule|alarm|procrastinating|overslept)\b/,
      /\b(my bank account|payday|rent|broke|leftovers?)\b/,
      /\b(best friend|group chat|group project|too busy)\b/,
      /\b(i'm trying|i forgot|i haven't|i thought|i realized)\b/,
      /\b(gpa|grades?|campus|registration|office hours)\b/,
      /\b(all-nighter|burnout|sleep deprived|running late)\b/,
      /\b(student loans?|tuition|graduation|career fair)\b/,
    ],
  },
  {
    style: 'wordplay',
    patterns: [
      /\b(pun|puns|punny|wordplay|double meaning)\b/,
      /\b(what do you call|why did the|knock knock)\b/,
      /\b(more like|no pun intended)\b/,
      /\b(play on words|dad joke)\b/,
    ],
  },
  {
    style: 'dark',
    patterns: [
      /\b(death|funeral|graveyard|coffin|tombstone)\b/,
      /\b(doomsday|apocalypse|afterlife|grim reaper)\b/,
      /\b(existential crisis|existential dread)\b/,
      /\b(mortality|haunted|buried alive)\b/,
    ],
  },
  {
    style: 'wholesome',
    patterns: [
      /\b(cute|adorable|heartwarming|wholesome)\b/,
      /\b(friendship|kindness|supportive|comforting)\b/,
      /\b(proud of you|you got this|made my day)\b/,
      /\b(little puppy|little kitten|best hug)\b/,
      /\b(good vibes|spread kindness|happy tears)\b/,
      /\b(best day ever|pure happiness|little joys)\b/,
    ],
  },
  {
    style: 'absurd',
    patterns: [
      /\b(aliens?|spaceship|parallel universe|alternate dimension)\b/,
      /\b(talking potato|sentient|time travel|teleporting)\b/,
      /\b(interdimensional|outer space|invisible dinosaur)\b/,
      /\b(defying gravity|laws of physics|glitch in the matrix)\b/,
      /\b(government pigeon|secret wizard|evil toaster)\b/,
      /\b(surreal|nonsense|defies logic)\b/,
    ],
  },
]

export function classifyHumor(content: string): HumorStyle {
  const text = content.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim()

  if (!text) {
    return 'general'
  }

  let bestStyle: HumorStyle = 'general'
  let bestScore = 0

  // Calculate a score for each humor category.
  for (const rule of humorRules) {
    let score = 0

    for (const pattern of rule.patterns) {
      if (pattern.test(text)) {
        score += 1
      }
    }

    // Select the category with the strongest matching evidence.
    if (score > bestScore) {
      bestScore = score
      bestStyle = rule.style
    }
  }

  // Use General Humor when no category has matching evidence.
  return bestStyle
}
