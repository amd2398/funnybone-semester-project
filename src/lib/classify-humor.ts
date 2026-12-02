export type HumorStyle =
  | 'sarcastic'
  | 'relatable'
  | 'absurd'
  | 'wordplay'
  | 'dark'
  | 'wholesome'
  | 'self-deprecating'
  | 'satirical'
  | 'general'

type HumorRule = {
  style: HumorStyle
  weight: number
  patterns: RegExp[]
}

const humorRules: HumorRule[] = [
  {
    style: 'sarcastic',
    weight: 3,
    patterns: [
      /\b(oh great|yeah right|as if|just what i needed)\b/,
      /\b(love that|how wonderful|thanks a lot)\b/,
      /\b(what could possibly go wrong|said no one ever)\b/,
      /\b(totally fine|just perfect|so helpful)\b/,
      /\b(what a surprise|couldn't be better)\b/,
      /\b(just to get|only to find out)\b/,
      /\b(like it's their job|of course this happens)\b/,
      /\b(requires a full admissions cycle)\b/,
    ],
  },
  {
    style: 'self-deprecating',
    weight: 3,
    patterns: [
      /\b(i did zero work|did nothing|barely studied)\b/,
      /\b(i haven't studied|i didn't study|i forgot to study)\b/,
      /\b(thinking i failed|failed the exam|failed again)\b/,
      /\b(me pretending|me posing|me acting like)\b/,
      /\b(me thinking i'm ready|thinking i'm prepared)\b/,
      /\b(like i studied|one review sheet)\b/,
      /\b(i'm annoying|i'm the problem|my last brain cell)\b/,
      /\b(i have no idea|i'm cooked|i'm so cooked)\b/,
      /\b(no chatgpt left|questioning my life choices)\b/,
      /\b(my downfall|my own fault|my poor decisions)\b/,
      /\b(i can't even|i'm embarrassing myself)\b/,
    ],
  },
  {
    style: 'satirical',
    weight: 4,
    patterns: [
      /\b(committee approval|bureaucracy|administration)\b/,
      /\b(university policy|corporate greed|institutional)\b/,
      /\b(crypto coaching|corporate culture|capitalism)\b/,
      /\b(public safety|university president)\b/,
      /\b(political campaign|government policy)\b/,
      /\b(student government|university leadership)\b/,
      /\b(paying \d+k|tuition increase)\b/,
    ],
  },
  {
    style: 'absurd',
    weight: 4,
    patterns: [
      /\b(aliens?|spaceship|parallel universe)\b/,
      /\b(alternate dimension|time travel|teleporting)\b/,
      /\b(sentient|talking potato|invisible dinosaur)\b/,
      /\b(interdimensional|defying gravity)\b/,
      /\b(glitch in the matrix|laws of physics)\b/,
      /\b(secret wizard|evil toaster|government pigeon)\b/,
      /\b(surreal|nonsense|defies logic)\b/,
      /\b(holding a press conference|declaring war)\b/,
      /\b(moment of silence|holding a funeral for)\b/,
      /\b(summoning|ritual sacrifice|possessed)\b/,
      /\b(final boss|villain origin story)\b/,
      /\b(universe finally loves me)\b/,
    ],
  },
  {
    style: 'wordplay',
    weight: 4,
    patterns: [
      /\b(puns?|punny|wordplay|double meaning)\b/,
      /\b(what do you call|why did the|knock knock)\b/,
      /\b(more like|no pun intended)\b/,
      /\b(play on words|dad joke)\b/,
    ],
  },
  {
    style: 'dark',
    weight: 4,
    patterns: [
      /\b(death|funeral|graveyard|coffin|tombstone)\b/,
      /\b(doomsday|apocalypse|afterlife|grim reaper)\b/,
      /\b(existential crisis|existential dread)\b/,
      /\b(mortality|haunted|buried alive)\b/,
    ],
  },
  {
    style: 'wholesome',
    weight: 3,
    patterns: [
      /\b(cute|adorable|heartwarming|wholesome)\b/,
      /\b(friendship|kindness|supportive|comforting)\b/,
      /\b(proud of you|you got this|made my day)\b/,
      /\b(little puppy|little kitten|best hug)\b/,
      /\b(good vibes|happy tears|little joys)\b/,
      /\b(best day ever|pure happiness)\b/,
      /\b(sunset view|finally found the chill)\b/,
      /\b(small victories|little things in life)\b/,
      /\b(makes me happy|so grateful|feeling blessed)\b/,
    ],
  },
  {
    style: 'relatable',
    weight: 1,
    patterns: [
      /\b(me when|me after|me realizing|me trying)\b/,
      /\b(me opening|me showing up|me and my friends)\b/,
      /\b(that moment|my life|every time|when you|when i)\b/,
      /\b(exams?|midterms?|finals?|studying|studied|homework)\b/,
      /\b(professors?|lectures?|assignments?|deadlines?|syllabus)\b/,
      /\b(college|classes|class average|course evaluations?)\b/,
      /\b(interviews?|internships?|job applications?|rejected)\b/,
      /\b(dining points|dining dollars|meal plans?|roommates?|dorms?)\b/,
      /\b(monday|sleep schedule|alarm|procrastinating|overslept)\b/,
      /\b(my bank account|payday|rent|broke|leftovers?)\b/,
      /\b(best friend|bestie|group chat|group project|too busy)\b/,
      /\b(i'm trying|i forgot|i thought|i realized)\b/,
      /\b(gpa|grades?|campus|registration|office hours)\b/,
      /\b(all[- ]nighter|burnout|sleep deprived|running late)\b/,
      /\b(student loans?|tuition|graduation|career fair)\b/,
      /\b(gradescope|canvas|butler|lerner|sidechat)\b/,
      /\b(reading week|reading room|coffee chat|campus wifi)\b/,
      /\b(situationship|texting|replies|dating|single era)\b/,
      /\b(holding the door|hold the door|bluetooth)\b/,
      /\b(getting called on|rejection email|winter winds)\b/,
      /\b(bedrotting|bed rotting|sneezing|oversleeping)\b/,
      /\b(advanced programming|course registration)\b/,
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

  for (const rule of humorRules) {
    let matches = 0

    for (const pattern of rule.patterns) {
      if (pattern.test(text)) {
        matches += 1
      }
    }

    // More distinctive humor patterns receive higher weight.
    const score = matches * rule.weight

    if (score > bestScore) {
      bestScore = score
      bestStyle = rule.style
    }
  }

  return bestStyle
}
