"use strict";
// Earlier-term presentation material. Shared revision decks keep the existing lesson IDs.
const EARLY_LEGACY=[
  {
    "id": "u1",
    "s": "Maths",
    "topic": "Geometry",
    "title": "Right angles and symmetry",
    "lesson": "A right angle is a quarter turn. Parallel lines remain the same distance apart. Symmetry makes matching reflected halves.",
    "example": "A non-square rectangle has four right angles and two lines of symmetry.",
    "qs": [
      {
        "q": "How many right angles does a rectangle have?",
        "a": [
          "4",
          "2",
          "6"
        ],
        "correct": 0,
        "why": "All four corners are right angles."
      },
      {
        "q": "How many symmetry lines has a non-square rectangle?",
        "a": [
          "4",
          "2",
          "1"
        ],
        "correct": 1,
        "why": "The horizontal and vertical midlines are its lines of symmetry."
      },
      {
        "q": "Which lines never meet?",
        "a": [
          "Intersecting lines",
          "Perpendicular lines",
          "Parallel lines"
        ],
        "correct": 2,
        "why": "Parallel lines stay the same distance apart."
      },
      {
        "q": "Which shape always has four right angles?",
        "a": [
          "Rhombus",
          "Rectangle",
          "Kite"
        ],
        "correct": 1,
        "why": "Rectangle corners are right angles."
      },
      {
        "q": "How many lines of symmetry has an equilateral triangle?",
        "a": [
          "1",
          "0",
          "3"
        ],
        "correct": 2,
        "why": "Each vertex joins the opposite midpoint."
      },
      {
        "q": "How many lines of symmetry has a regular hexagon?",
        "a": [
          "6",
          "3",
          "2"
        ],
        "correct": 0,
        "why": "Three through vertices and three through sides."
      },
      {
        "q": "Which lines are perpendicular?",
        "a": [
          "Meet at 45°",
          "Meet at 90°",
          "Never meet"
        ],
        "correct": 1,
        "why": "Perpendicular lines form a right angle."
      },
      {
        "q": "Which triangle has no symmetry?",
        "a": [
          "Equilateral",
          "Isosceles",
          "Scalene"
        ],
        "correct": 2,
        "why": "Its sides have different lengths."
      },
      {
        "q": "A dot 4 squares above a horizontal mirror reflects to…",
        "a": [
          "4 squares below",
          "4 squares right",
          "On the line"
        ],
        "correct": 0,
        "why": "Equal perpendicular distance."
      },
      {
        "q": "Which is true?",
        "a": [
          "Squares have no parallel sides",
          "A square is a rectangle",
          "Every rectangle is a square"
        ],
        "correct": 1,
        "why": "Squares have four right angles."
      }
    ],
    "challenge": "Draw a shape with exactly one line of symmetry and explain why.",
    "model": "A non-equilateral isosceles triangle has one line through its apex and the midpoint of its base.",
    "extension": "Draw a square, non-square rectangle and scalene triangle. Mark their symmetry lines and right angles.",
    "extensionModel": "Square: 4 symmetry lines and 4 right angles. Non-square rectangle: 2 lines and 4 right angles. Scalene triangle: 0 symmetry lines and at most 1 right angle."
  },
  {
    "id": "u3",
    "s": "Maths",
    "topic": "Calculations",
    "title": "Addition and subtraction",
    "lesson": "Use partitioning and regrouping to calculate. Use inverse operations to check.",
    "example": "468 + 157 = 625. Check: 625 − 157 = 468.",
    "qs": [
      {
        "q": "374 + 258 = ?",
        "a": [
          "522",
          "642",
          "632"
        ],
        "correct": 2,
        "why": "374 + 200 + 58 = 632."
      },
      {
        "q": "802 − 367 = ?",
        "a": [
          "435",
          "445",
          "535"
        ],
        "correct": 0,
        "why": "Subtract 300, then 60, then 7."
      },
      {
        "q": "? + 146 = 500",
        "a": [
          "646",
          "354",
          "344"
        ],
        "correct": 1,
        "why": "500 − 146 = 354."
      },
      {
        "q": "568 + 247 = ?",
        "a": [
          "815",
          "805",
          "715"
        ],
        "correct": 0,
        "why": "568 + 200 + 47 = 815."
      },
      {
        "q": "900 − 486 = ?",
        "a": [
          "514",
          "414",
          "424"
        ],
        "correct": 1,
        "why": "486 + 414 = 900."
      },
      {
        "q": "725 − 298 = ?",
        "a": [
          "437",
          "423",
          "427"
        ],
        "correct": 2,
        "why": "725 − 300 + 2."
      },
      {
        "q": "382 + ? = 650.",
        "a": [
          "268",
          "278",
          "368"
        ],
        "correct": 0,
        "why": "650 − 382 = 268."
      },
      {
        "q": "Estimate 398 + 203.",
        "a": [
          "800",
          "600",
          "400"
        ],
        "correct": 1,
        "why": "400 + 200 = 600."
      },
      {
        "q": "620 pencils, 185 sold. Remaining?",
        "a": [
          "445",
          "805",
          "435"
        ],
        "correct": 2,
        "why": "620 − 185 = 435."
      },
      {
        "q": "Which checks 246 + 389 = 635?",
        "a": [
          "635 − 389 = 246",
          "635 + 389 = 246",
          "389 − 246 = 635"
        ],
        "correct": 0,
        "why": "Subtraction is the inverse."
      }
    ],
    "challenge": "A library has 348 books, buys 175 and lends 96. How many remain?",
    "model": "348 + 175 − 96 = 427 books.",
    "extension": "A school collects 465 bottles on Monday and 378 on Tuesday, then recycles 289. Estimate, calculate and check what remains.",
    "extensionModel": "Estimate 500 + 400 − 300 = 600. Exact 843 − 289 = 554. Check 554 + 289 = 843."
  },
  {
    "id": "u4",
    "s": "Maths",
    "topic": "Multiplication",
    "title": "Factors and multiples",
    "lesson": "A factor divides a number exactly. A multiple is the result of multiplying by a whole number.",
    "example": "Factors of 12 are 1, 2, 3, 4, 6 and 12.",
    "qs": [
      {
        "q": "Which is a factor of 24?",
        "a": [
          "6",
          "5",
          "7"
        ],
        "correct": 0,
        "why": "24 ÷ 6 = 4."
      },
      {
        "q": "Which is a multiple of both 4 and 6?",
        "a": [
          "18",
          "24",
          "8"
        ],
        "correct": 1,
        "why": "24 = 4 × 6."
      },
      {
        "q": "84 ÷ 7 = ?",
        "a": [
          "11",
          "13",
          "12"
        ],
        "correct": 2,
        "why": "7 × 12 = 84."
      },
      {
        "q": "Factor of 42?",
        "a": [
          "9",
          "7",
          "8"
        ],
        "correct": 1,
        "why": "42 = 6 × 7."
      },
      {
        "q": "Not a factor of 30?",
        "a": [
          "5",
          "6",
          "4"
        ],
        "correct": 2,
        "why": "30 is not divisible by 4."
      },
      {
        "q": "Next multiple of 8 after 48?",
        "a": [
          "56",
          "54",
          "64"
        ],
        "correct": 0,
        "why": "48 + 8."
      },
      {
        "q": "Common multiple of 3 and 5?",
        "a": [
          "33",
          "45",
          "25"
        ],
        "correct": 1,
        "why": "45 is divisible by both."
      },
      {
        "q": "How many factors has prime 13?",
        "a": [
          "1",
          "3",
          "2"
        ],
        "correct": 2,
        "why": "1 and 13."
      },
      {
        "q": "96 ÷ 8 = ?",
        "a": [
          "12",
          "11",
          "13"
        ],
        "correct": 0,
        "why": "12 × 8 = 96."
      },
      {
        "q": "Pair multiplying to 72?",
        "a": [
          "6 and 11",
          "8 and 9",
          "7 and 10"
        ],
        "correct": 1,
        "why": "8 × 9 = 72."
      }
    ],
    "challenge": "Find every factor pair of 36.",
    "model": "1×36, 2×18, 3×12, 4×9 and 6×6.",
    "extension": "List every factor of 48. Circle those that also divide 36. Explain your method.",
    "extensionModel": "48: 1,2,3,4,6,8,12,16,24,48. Common: 1,2,3,4,6,12. Work through factor pairs."
  },
  {
    "id": "u7",
    "s": "Maths",
    "topic": "Data and chance",
    "title": "Statistics and probability",
    "lesson": "A frequency tells us how often something occurs. Chance words describe likelihood.",
    "example": "In a bag with three red counters and one blue, red is more likely on a random draw.",
    "qs": [
      {
        "q": "A fair coin lands heads with what chance?",
        "a": [
          "Equally likely as tails",
          "Impossible",
          "Certain"
        ],
        "correct": 0,
        "why": "Both faces have the same chance."
      },
      {
        "q": "8 cats, 5 dogs, 3 birds: total pets?",
        "a": [
          "15",
          "16",
          "13"
        ],
        "correct": 1,
        "why": "8 + 5 + 3 = 16."
      },
      {
        "q": "A bag contains only green counters. Drawing red is…",
        "a": [
          "Certain",
          "Likely",
          "Impossible"
        ],
        "correct": 2,
        "why": "There are no red counters."
      },
      {
        "q": "A standard six-sided die lands on 7. This is…",
        "a": [
          "Likely",
          "Impossible",
          "Certain"
        ],
        "correct": 1,
        "why": "Faces are 1 to 6."
      },
      {
        "q": "Bag: 5 red and 2 blue. More likely?",
        "a": [
          "Blue",
          "Equal",
          "Red"
        ],
        "correct": 2,
        "why": "More red counters."
      },
      {
        "q": "Spinner has 4 equal sections, 2 blue. Chance?",
        "a": [
          "1/2",
          "1/4",
          "3/4"
        ],
        "correct": 0,
        "why": "2/4 = 1/2."
      },
      {
        "q": "Votes: football 12, swimming 8, tennis 5. Total?",
        "a": [
          "30",
          "25",
          "20"
        ],
        "correct": 1,
        "why": "12 + 8 + 5."
      },
      {
        "q": "How many more football votes than tennis?",
        "a": [
          "17",
          "8",
          "7"
        ],
        "correct": 2,
        "why": "12 − 5."
      },
      {
        "q": "Mode of 2,3,3,5,8?",
        "a": [
          "3",
          "2",
          "5"
        ],
        "correct": 0,
        "why": "3 occurs most often."
      },
      {
        "q": "Why repeat coin tosses?",
        "a": [
          "Change the coin",
          "Collect more evidence",
          "Make heads certain"
        ],
        "correct": 1,
        "why": "More trials provide evidence."
      }
    ],
    "challenge": "Design a fair four-colour spinner.",
    "model": "Four equal-sized sections, one per colour.",
    "extension": "Create a tally chart of fictional favourite games for 20 children. Describe the most and least popular.",
    "extensionModel": "Example fictional tally: football 8, skipping 5, tag 4, puzzles 3. Total = 20. Football is most popular (8); puzzles is least popular (3). Draw tally marks in groups of five."
  },
  {
    "id": "u8",
    "s": "English",
    "topic": "Reading",
    "title": "Retrieval and inference",
    "lesson": "Retrieval finds stated information. Inference uses clues and reasoning.",
    "example": "At the gate, Mina gripped her bag tightly. She took a deep breath before stepping into the new classroom. She may feel nervous.",
    "qs": [
      {
        "q": "Using the worked example above: Where is Mina at first?",
        "a": [
          "On a bus",
          "At the gate",
          "In a shop"
        ],
        "correct": 1,
        "why": "The first words tell us."
      },
      {
        "q": "Using the worked example above: Which feeling is best supported?",
        "a": [
          "Bored",
          "Angry",
          "Nervous"
        ],
        "correct": 2,
        "why": "Gripping the bag suggests nervousness."
      },
      {
        "q": "Using the worked example above: Which evidence supports this?",
        "a": [
          "She gripped her bag tightly",
          "The bag was blue",
          "She bought a pencil"
        ],
        "correct": 0,
        "why": "Only this detail is stated and supports the inference."
      },
      {
        "q": "Ari placed his wet umbrella by the door. What was likely happening outside?",
        "a": [
          "Heavy snow",
          "Midnight",
          "Rain"
        ],
        "correct": 2,
        "why": "The wet umbrella suggests rain."
      },
      {
        "q": "Lila grinned and held up her medal. How might she feel?",
        "a": [
          "Proud",
          "Bored",
          "Worried"
        ],
        "correct": 0,
        "why": "Her grin and medal suggest pride."
      },
      {
        "q": "Ben whispered in the library. Which word describes his speech?",
        "a": [
          "Ben",
          "Whispered",
          "Library"
        ],
        "correct": 1,
        "why": "‘Whispered’ means ‘spoke quietly’."
      },
      {
        "q": "A kitten hid when thunder boomed. How might it feel?",
        "a": [
          "Hungry",
          "Sleepy",
          "Frightened"
        ],
        "correct": 2,
        "why": "Hiding suggests fear."
      },
      {
        "q": "What is retrieval?",
        "a": [
          "Finding stated information",
          "Inventing an ending",
          "Guessing"
        ],
        "correct": 0,
        "why": "Retrieval locates explicit details."
      },
      {
        "q": "What supports an inference?",
        "a": [
          "A random guess",
          "A clue from the text",
          "An unrelated fact"
        ],
        "correct": 1,
        "why": "Evidence supports reasoning."
      },
      {
        "q": "Sam checked the clock repeatedly and tapped his foot. What is suggested?",
        "a": [
          "Sleepiness",
          "Joy",
          "Impatience"
        ],
        "correct": 2,
        "why": "Repeated checking suggests impatience."
      }
    ],
    "challenge": "Reread the short Mina passage in the worked example. Write one inference about Mina’s feelings. Quote a detail and explain how it supports your idea.",
    "model": "Mina feels nervous because she “gripped her bag tightly”. This suggests she is worried about entering the classroom.",
    "extension": "Read: Noor froze when the door opened, then hid her unfinished poster. Suggest two possible feelings and quote evidence.",
    "extensionModel": "Nervous or embarrassed: she froze and hid the poster. Other evidence-based interpretations are possible.",
    "readingText": "Asha stood outside the music room. She rubbed her hands together and read the audition notice again. When her name was called, she took a slow breath. After playing the first few notes, her shoulders relaxed. She smiled when the teacher nodded.",
    "readingQuestions": [
      [
        "Where was Asha waiting?",
        "Outside the music room."
      ],
      [
        "How do Asha's feelings change? Use two details.",
        "She seems nervous at first (rubs hands, takes a slow breath), then more relaxed (shoulders relax, smiles)."
      ],
      [
        "Write 80–100 words about a character whose feelings change. Show the change through actions rather than naming every feeling.",
        "A strong response uses contrasting actions at the start and end, and a clear reason for the change."
      ]
    ]
  },
  {
    "id": "u9",
    "s": "English",
    "topic": "Vocabulary",
    "title": "Meaning and word choice",
    "lesson": "Use nearby words to infer meaning. Choose precise words to create a picture.",
    "example": "The exhausted runner slumped onto a bench. Exhausted means very tired.",
    "qs": [
      {
        "q": "What does exhausted mean?",
        "a": [
          "Very hungry",
          "Very excited",
          "Very tired"
        ],
        "correct": 2,
        "why": "The runner slumps after running."
      },
      {
        "q": "Synonym of enormous?",
        "a": [
          "Huge",
          "Tiny",
          "Quiet"
        ],
        "correct": 0,
        "why": "Both mean very large."
      },
      {
        "q": "Which verb suggests moving quietly?",
        "a": [
          "Thundered",
          "Crept",
          "Stomped"
        ],
        "correct": 1,
        "why": "Crept suggests quiet movement."
      },
      {
        "q": "Meaning of delighted?",
        "a": [
          "Very pleased",
          "Very tired",
          "Very angry"
        ],
        "correct": 0,
        "why": "Delighted means very happy."
      },
      {
        "q": "Which verb suggests heavy, tired steps?",
        "a": [
          "Leapt",
          "Trudged",
          "Sprinted"
        ],
        "correct": 1,
        "why": "Trudged suggests effort."
      },
      {
        "q": "Meaning of enormous?",
        "a": [
          "Very young",
          "Very quiet",
          "Very large"
        ],
        "correct": 2,
        "why": "It describes size."
      },
      {
        "q": "Antonym of fragile?",
        "a": [
          "Sturdy",
          "Delicate",
          "Breakable"
        ],
        "correct": 0,
        "why": "Sturdy means strong."
      },
      {
        "q": "Meaning of a dim room?",
        "a": [
          "Warm",
          "Poorly lit",
          "Noisy"
        ],
        "correct": 1,
        "why": "Dim refers to low light."
      },
      {
        "q": "Which verb tells us that someone moved unsteadily?",
        "a": [
          "Went",
          "Was",
          "Staggered"
        ],
        "correct": 2,
        "why": "Staggered suggests unsteady movement."
      },
      {
        "q": "The path was narrow, so they walked in single file. Narrow means…",
        "a": [
          "Not wide",
          "Very steep",
          "Very long"
        ],
        "correct": 0,
        "why": "Single file is the clue."
      }
    ],
    "challenge": "Improve “The child walked into the room” to show a feeling without naming it.",
    "model": "The child crept inside, gripping the doorframe and glancing over her shoulder.",
    "extension": "Rewrite “The dog went across the garden” in three ways showing excitement, fear and tiredness.",
    "extensionModel": "Excited: The dog bounded across the garden. Fearful: The dog crept across the garden, tail tucked. Tired: The dog trudged across the garden, head low.",
    "readingText": "The weary hikers trudged along the path. A sudden breeze rustled the leaves. When they spotted a shelter, they quickened their steps. Inside, they found a sturdy bench and a flask of warm water. They rested before continuing.",
    "readingQuestions": [
      [
        "Use the context to explain weary and trudged.",
        "Weary means very tired; trudged means walked slowly with effort. They need rest."
      ],
      [
        "Why is quickened more precise than went?",
        "It tells us their speed increased, suggesting eagerness to reach shelter."
      ],
      [
        "Rewrite a 70–100-word journey scene using three precise verbs and context clues for one unfamiliar word.",
        "Use verbs such as crept, strode or hurried to convey movement; clues should help readers infer meaning."
      ]
    ]
  },
  {
    "id": "u10",
    "s": "English",
    "topic": "Grammar",
    "title": "Tenses and word classes",
    "lesson": "Adjectives describe nouns. Verbs show actions or states. Past continuous describes an ongoing past action.",
    "example": "The curious cat was watching a bird. Curious is an adjective, was watching is past continuous.",
    "qs": [
      {
        "q": "Adjective in “the bright moon”?",
        "a": [
          "bright",
          "the",
          "moon"
        ],
        "correct": 0,
        "why": "‘Bright’ describes the noun ‘moon’."
      },
      {
        "q": "Which is past continuous?",
        "a": [
          "I am playing.",
          "I was playing.",
          "I played."
        ],
        "correct": 1,
        "why": "Use ‘was’ or ‘were’ followed by a verb ending in -ing."
      },
      {
        "q": "The birds ___ singing yesterday.",
        "a": [
          "was",
          "is",
          "were"
        ],
        "correct": 2,
        "why": "‘Birds’ is a plural noun, so use ‘were’."
      },
      {
        "q": "Noun in “The bright star twinkled”?",
        "a": [
          "Twinkled",
          "Star",
          "Bright"
        ],
        "correct": 1,
        "why": "A star is a thing."
      },
      {
        "q": "Which is an adverb?",
        "a": [
          "Careful",
          "Care",
          "Carefully"
        ],
        "correct": 2,
        "why": "It describes how an action happens."
      },
      {
        "q": "They ___ home yesterday.",
        "a": [
          "walked",
          "walk",
          "walking"
        ],
        "correct": 0,
        "why": "Past simple."
      },
      {
        "q": "I ___ reading when it rained.",
        "a": [
          "am",
          "was",
          "were"
        ],
        "correct": 1,
        "why": "I was reading."
      },
      {
        "q": "She ___ every day.",
        "a": [
          "read",
          "reading",
          "reads"
        ],
        "correct": 2,
        "why": "In the present simple, the third-person singular form is ‘reads’."
      },
      {
        "q": "Which is a conjunction?",
        "a": [
          "Because",
          "Garden",
          "Quickly"
        ],
        "correct": 0,
        "why": "It links clauses."
      },
      {
        "q": "Which has an adjective and adverb?",
        "a": [
          "The fox slept.",
          "The quiet fox moved slowly.",
          "The fox moved."
        ],
        "correct": 1,
        "why": "‘Quiet’ describes the noun ‘fox’, and ‘slowly’ describes the verb ‘moved’."
      }
    ],
    "challenge": "Write a past continuous sentence with an adjective and adverb.",
    "model": "The curious dog was quietly digging in the garden.",
    "extension": "Write four sentences about an outdoor scene: present simple, past simple, past continuous and one with a conjunction. Label the verbs.",
    "extensionModel": "Present simple: Birds sing. Past simple: A bird flew away. Past continuous: The cat was watching. Conjunction: I stayed quiet because it was hunting. Verbs: sing; flew; was watching; stayed and was hunting.",
    "readingText": "Every morning, I walk past the garden. Yesterday, a robin landed beside the path. The gardener was quietly watering the flowers when the bird hopped closer. A bright butterfly fluttered above the tall plants. I stopped because I wanted to watch.",
    "readingQuestions": [
      [
        "Find a present simple verb, a past simple verb and a past continuous verb.",
        "walk; landed/hopped/fluttered/stopped/wanted; was watering."
      ],
      [
        "Explain how an adjective and an adverb add detail.",
        "Bright describes butterfly; quietly describes how the gardener was watering."
      ],
      [
        "Write a 90-word recount of a fictional outdoor scene, using past simple and past continuous appropriately. Underline or label two adjectives and an adverb.",
        "Keep the narrative in the past; use was/were + -ing for an ongoing action and precise descriptive words."
      ]
    ]
  },
  {
    "id": "u11",
    "s": "English",
    "topic": "Punctuation",
    "title": "Sentence boundaries and possession",
    "lesson": "Use capitals and suitable end punctuation. Apostrophes show possession or missing letters.",
    "example": "The girl's bag belongs to one girl. Don't is short for do not.",
    "qs": [
      {
        "q": "Which is correct?",
        "a": [
          "Where are you going",
          "Where are you going?",
          "where are you going."
        ],
        "correct": 1,
        "why": "A question begins with a capital letter and ends with a question mark."
      },
      {
        "q": "Contraction for do not?",
        "a": [
          "dont",
          "do'nt",
          "don't"
        ],
        "correct": 2,
        "why": "The apostrophe marks the missing ‘o’ in ‘not’."
      },
      {
        "q": "One girl owns the bag. Which is correct?",
        "a": [
          "the girl's bag",
          "the girls bag",
          "the girls' bag"
        ],
        "correct": 0,
        "why": "Add an apostrophe and ‘s’ to show singular possession."
      },
      {
        "q": "Which is a complete sentence?",
        "a": [
          "Under the table.",
          "Because it was cold.",
          "The dog barked loudly."
        ],
        "correct": 2,
        "why": "It has a subject and a verb and expresses a complete thought."
      },
      {
        "q": "Which needs a question mark?",
        "a": [
          "Where is your bag",
          "Put your bag away",
          "The bag is blue"
        ],
        "correct": 0,
        "why": "It asks a question."
      },
      {
        "q": "Contraction of cannot?",
        "a": [
          "ca'nt",
          "can't",
          "cant'"
        ],
        "correct": 1,
        "why": "The apostrophe marks the missing letters."
      },
      {
        "q": "Two girls own bags together. Which is correct?",
        "a": [
          "The girl's bags",
          "The girls bags",
          "The girls' bags"
        ],
        "correct": 2,
        "why": "For a plural noun ending in ‘s’, place the apostrophe after the ‘s’."
      },
      {
        "q": "Correct direct speech?",
        "a": [
          "“Hello,” said Mia.",
          "“Hello”, said Mia.",
          "Hello, said Mia."
        ],
        "correct": 0,
        "why": "The comma comes before the closing speech mark."
      },
      {
        "q": "Which uses capitals correctly?",
        "a": [
          "We visited bangkok.",
          "We visited Bangkok.",
          "we visited Bangkok."
        ],
        "correct": 1,
        "why": "Use capital letters at the start of a sentence and for proper nouns."
      },
      {
        "q": "Which is a clear warning?",
        "a": [
          "Where are you!",
          "The book is blue!",
          "Watch out!"
        ],
        "correct": 2,
        "why": "An exclamation mark can mark a warning."
      }
    ],
    "challenge": "Write a two-line conversation with correct direct speech punctuation.",
    "model": "“Are you ready?” asked Ben.\n“Almost,” replied Ana.",
    "extension": "Correct: yesterday ben said “i cant find my brothers bag” (one brother). Explain the punctuation.",
    "extensionModel": "Yesterday, Ben said, “I can't find my brother's bag.” Use capitals, contraction, singular possession and speech marks.",
    "readingText": "On Friday, Ella found a small notebook beside the gate. The notebook's cover was torn. “Is this yours?” she asked a friend. “I can't find mine,” he replied. They checked the name inside and returned it to the owner's bag.",
    "readingQuestions": [
      [
        "Find one contraction and one possessive apostrophe. Explain their jobs.",
        "can't: missing letters in cannot; notebook's or owner's: possession."
      ],
      [
        "Explain why the question mark belongs inside the speech marks.",
        "It marks the words spoken as a question, rather than the reporting clause."
      ],
      [
        "Write a short dialogue in which two fictional friends return a lost item. Include two correctly punctuated speech turns, a contraction and a possessive apostrophe.",
        "Start each new speaker on a new line; punctuate speech, distinguish possession from contractions and preserve meaning."
      ]
    ]
  },
  {
    "id": "u12",
    "s": "English",
    "topic": "Spelling",
    "title": "Prefixes and homophones",
    "lesson": "A prefix goes before a base word. Homophones sound alike but have different meanings or spellings.",
    "example": "Un + happy = unhappy. Their shows possession, there refers to a place.",
    "qs": [
      {
        "q": "Which means not kind?",
        "a": [
          "kindness",
          "kindly",
          "unkind"
        ],
        "correct": 2,
        "why": "Un- can mean not."
      },
      {
        "q": "They packed ___ bags.",
        "a": [
          "their",
          "there",
          "they're"
        ],
        "correct": 0,
        "why": "‘Their’ shows possession."
      },
      {
        "q": "Plural of city?",
        "a": [
          "cityes",
          "cities",
          "citys"
        ],
        "correct": 1,
        "why": "When a noun ends in a consonant followed by ‘y’, change the ‘y’ to ‘ies’ to form the plural."
      },
      {
        "q": "Which means do again?",
        "a": [
          "Redo",
          "Undo",
          "Overdo"
        ],
        "correct": 0,
        "why": "Re- means again."
      },
      {
        "q": "Which means not possible?",
        "a": [
          "Prepossible",
          "Impossible",
          "Repossible"
        ],
        "correct": 1,
        "why": "Im- means not."
      },
      {
        "q": "___ going to the park.",
        "a": [
          "Their",
          "There",
          "They're"
        ],
        "correct": 2,
        "why": "‘They’re’ is a contraction of ‘they are’."
      },
      {
        "q": "Put the books over ___.",
        "a": [
          "there",
          "their",
          "they're"
        ],
        "correct": 0,
        "why": "‘There’ can indicate a place."
      },
      {
        "q": "I can ___ the birds.",
        "a": [
          "hair",
          "hear",
          "here"
        ],
        "correct": 1,
        "why": "‘Hear’ means to perceive sound."
      },
      {
        "q": "Plural of baby?",
        "a": [
          "Babys",
          "Babyes",
          "Babies"
        ],
        "correct": 2,
        "why": "When a noun ends in a consonant followed by ‘y’, change the ‘y’ to ‘ies’ to form the plural."
      },
      {
        "q": "Which prefix means before?",
        "a": [
          "Pre-",
          "Re-",
          "Un-"
        ],
        "correct": 0,
        "why": "Pre- means before."
      }
    ],
    "challenge": "Write a sentence using there, their and they're.",
    "model": "They're walking to their classroom over there.",
    "extension": "Write sentences using rewrite, unhappy, impossible, their and there.",
    "extensionModel": "I will rewrite my story. The puppy looked unhappy. It seemed impossible to open the box. Their bags are there.",
    "readingText": "The team had to rewrite their poster after a spelling mistake. They were unhappy at first, but their teacher said that mistakes help people learn. “They're working hard over there,” a visitor remarked. By lunchtime, the new poster was ready and the team felt pleased.",
    "readingQuestions": [
      [
        "Explain the prefixes in rewrite and unhappy.",
        "re- means again; un- means not."
      ],
      [
        "Explain why their, they're and there have different spellings.",
        "Their shows possession; they're is they are; there refers to a place or introduces existence."
      ],
      [
        "Write a short fictional school scene using rewrite, disagree, impossible, their, they're and there accurately.",
        "Use prefixes to change meaning; use all three homophones in correct contexts; check sentence punctuation."
      ]
    ]
  },
  {
    "id": "u13",
    "s": "English",
    "topic": "Writing",
    "title": "Paragraphs and purpose",
    "lesson": "Paragraphs group connected ideas. Choose words and structure to suit the purpose and audience.",
    "example": "A persuasive letter asks for action and gives reasons.",
    "qs": [
      {
        "q": "What is a paragraph for?",
        "a": [
          "Grouping related ideas",
          "Making all sentences long",
          "Adding unrelated ideas"
        ],
        "correct": 0,
        "why": "A paragraph organises connected ideas."
      },
      {
        "q": "Which opening builds suspense?",
        "a": [
          "There are seven days in a week.",
          "The locked box began to shake.",
          "I ate lunch."
        ],
        "correct": 1,
        "why": "The unexpected event makes the reader curious."
      },
      {
        "q": "What should a persuasive letter include?",
        "a": [
          "Only random facts",
          "No opinion",
          "Reasons supporting a request"
        ],
        "correct": 2,
        "why": "Reasons help convince the reader."
      },
      {
        "q": "Which is persuasive?",
        "a": [
          "Once upon a time…",
          "We should plant trees because they provide shade.",
          "The tree is tall."
        ],
        "correct": 1,
        "why": "It asks for action and gives a reason."
      },
      {
        "q": "Formal greeting?",
        "a": [
          "Yo!",
          "Once upon a time,",
          "Dear Headteacher,"
        ],
        "correct": 2,
        "why": "Suitable for a formal letter."
      },
      {
        "q": "Which adds a reason?",
        "a": [
          "Furthermore",
          "Yesterday",
          "Suddenly"
        ],
        "correct": 0,
        "why": "Furthermore introduces another point."
      },
      {
        "q": "Which is a topic sentence?",
        "a": [
          "The end.",
          "A reading corner would help our class.",
          "The cushion is blue."
        ],
        "correct": 1,
        "why": "It introduces the main idea."
      },
      {
        "q": "Which belongs in a recount?",
        "a": [
          "Buy this now!",
          "Mix flour and water.",
          "First, we boarded the bus."
        ],
        "correct": 2,
        "why": "A recount sequences past events."
      },
      {
        "q": "Why start a new paragraph?",
        "a": [
          "Introduce a new idea or event",
          "After every word",
          "Only at the end"
        ],
        "correct": 0,
        "why": "Paragraphs organise ideas."
      },
      {
        "q": "Clear conclusion to a request?",
        "a": [
          "Suddenly I ran.",
          "Please consider our suggestion.",
          "The sky is blue."
        ],
        "correct": 1,
        "why": "Restate the request politely."
      }
    ],
    "challenge": "Write a paragraph asking for a classroom reading corner. Read it aloud if possible.",
    "model": "A reading corner would give us a quiet place to enjoy books. Please consider adding one so we can discover new stories.",
    "extension": "Write a two-paragraph persuasive letter requesting a new playground activity. Include two reasons and a polite ending.",
    "extensionModel": "Dear Teacher,\nPlease consider adding a skipping area to our playground. Skipping helps us stay active and practise coordination.\nIt would also give pupils another choice at break time. Thank you for considering my suggestion.",
    "readingText": "Our class could create a small wildlife corner in the garden. Pupils could observe insects and learn about habitats. A second benefit is teamwork: groups could take turns caring for the plants. Although space is limited, a few pots would be enough for a trial. Please consider our suggestion.",
    "readingQuestions": [
      [
        "What is the writer's purpose and audience?",
        "Persuade a school decision-maker to try a wildlife corner."
      ],
      [
        "Identify two distinct reasons and explain where a new paragraph might begin.",
        "Learning about habitats; teamwork. Begin a new paragraph at A second benefit, or separate proposal, reasons and conclusion."
      ],
      [
        "Write a two- or three-paragraph proposal for a fictional school improvement. Include a clear request, two distinct reasons and a polite conclusion.",
        "Organise connected ideas by paragraph, support each reason and end with a respectful action request."
      ]
    ]
  },
  {
    "id": "u14",
    "s": "Science",
    "topic": "Living things",
    "title": "Skeletons and movement",
    "lesson": "A skeleton supports and protects the body. Muscles work with bones to move.",
    "example": "The skull protects the brain and the rib cage protects the heart and lungs.",
    "qs": [
      {
        "q": "What protects the brain?",
        "a": [
          "Rib cage",
          "Skull",
          "Femur"
        ],
        "correct": 1,
        "why": "The skull surrounds the brain."
      },
      {
        "q": "Which animal has a backbone?",
        "a": [
          "Earthworm",
          "Butterfly",
          "Cat"
        ],
        "correct": 2,
        "why": "A cat is a vertebrate."
      },
      {
        "q": "What helps move bones at joints?",
        "a": [
          "Muscles",
          "Hair",
          "Teeth"
        ],
        "correct": 0,
        "why": "Muscles contract and pull on bones."
      },
      {
        "q": "What protects heart and lungs?",
        "a": [
          "Skull",
          "Femur",
          "Rib cage"
        ],
        "correct": 2,
        "why": "Ribs surround the chest."
      },
      {
        "q": "Which is a joint?",
        "a": [
          "Knee",
          "Tooth",
          "Skull bone"
        ],
        "correct": 0,
        "why": "Bones meet at joints."
      },
      {
        "q": "Which is an invertebrate?",
        "a": [
          "Fish",
          "Earthworm",
          "Frog"
        ],
        "correct": 1,
        "why": "Earthworms lack a backbone."
      },
      {
        "q": "How do muscles move bones?",
        "a": [
          "Turn into bones",
          "Push directly",
          "Contract and pull"
        ],
        "correct": 2,
        "why": "Muscles contract to pull."
      },
      {
        "q": "A skeleton helps…",
        "a": [
          "Support body shape",
          "Digest food",
          "Produce light"
        ],
        "correct": 0,
        "why": "Skeletons support bodies."
      },
      {
        "q": "Which is a vertebrate?",
        "a": [
          "Butterfly",
          "Lizard",
          "Snail"
        ],
        "correct": 1,
        "why": "Lizards have backbones."
      },
      {
        "q": "What connects bones at joints?",
        "a": [
          "Hair",
          "Skin only",
          "Ligaments"
        ],
        "correct": 2,
        "why": "Ligaments connect bones."
      }
    ],
    "challenge": "Explain two jobs of a skeleton.",
    "model": "Support, protection and helping movement are possible answers.",
    "extension": "Compare a human and fish skeleton. Describe a similarity and differences linked to movement.",
    "extensionModel": "Both human and fish skeletons have a backbone. A human skeleton has arms and legs that help with walking and handling objects. A fish’s backbone and fin supports help it swim and steer."
  },
  {
    "id": "u16",
    "s": "Science",
    "topic": "Energy",
    "title": "Energy transfers",
    "lesson": "Energy can be transferred between objects and surroundings. Transfers can be noticed through light, sound, movement or warming.",
    "example": "A torch transfers energy from a battery to light and warming.",
    "qs": [
      {
        "q": "Useful output of a torch?",
        "a": [
          "Light",
          "Water",
          "Food"
        ],
        "correct": 0,
        "why": "A torch produces light."
      },
      {
        "q": "What happens when rubbing hands?",
        "a": [
          "Magnetism",
          "Warming",
          "Freezing"
        ],
        "correct": 1,
        "why": "Some energy transfers as warming."
      },
      {
        "q": "Which produces sound?",
        "a": [
          "A closed notebook",
          "A stationary pencil",
          "A ringing bell"
        ],
        "correct": 2,
        "why": "The vibrating bell produces sound."
      },
      {
        "q": "Useful output of a speaker?",
        "a": [
          "Chemical",
          "Sound",
          "Light"
        ],
        "correct": 1,
        "why": "A speaker produces sound."
      },
      {
        "q": "Useful output of a fan?",
        "a": [
          "Light",
          "Food",
          "Movement"
        ],
        "correct": 2,
        "why": "It moves air."
      },
      {
        "q": "What can happen when a ball rolls down a slope?",
        "a": [
          "It speeds up",
          "It becomes light",
          "It loses all mass"
        ],
        "correct": 0,
        "why": "Gravity can accelerate it."
      },
      {
        "q": "Energy transfer from a warm mug to a cooler hand?",
        "a": [
          "Sound only",
          "Heating",
          "Light only"
        ],
        "correct": 1,
        "why": "Energy transfers from warmer to cooler."
      },
      {
        "q": "Which produces useful light?",
        "a": [
          "Whistle",
          "Spring",
          "Lamp"
        ],
        "correct": 2,
        "why": "A lamp emits light."
      },
      {
        "q": "Energy store in food?",
        "a": [
          "Chemical",
          "Sound",
          "Light"
        ],
        "correct": 0,
        "why": "Food stores energy chemically."
      },
      {
        "q": "Can energy be created from nothing in an ordinary transfer?",
        "a": [
          "Only in a torch",
          "No",
          "Yes"
        ],
        "correct": 1,
        "why": "Energy is conserved."
      }
    ],
    "challenge": "Describe energy transfers in a battery-powered toy car.",
    "model": "Stored energy in the battery is transferred to the motor, producing movement and some warming or sound.",
    "extension": "Draw energy-transfer diagrams for a battery torch and wind-up toy. Include a less useful output.",
    "extensionModel": "Torch: chemical store to electrical transfer, light and heating. Toy: elastic store to movement, sound and heating."
  },
  {
    "id": "u17",
    "s": "Science",
    "topic": "Scientific enquiry",
    "title": "Fair tests and evidence",
    "lesson": "Change one relevant factor and keep other relevant factors the same. Use evidence for conclusions.",
    "example": "Compare absorbency using equal pieces of material and equal amounts of water.",
    "qs": [
      {
        "q": "What changes when comparing paper types?",
        "a": [
          "Everything",
          "Paper type",
          "Paper size as well"
        ],
        "correct": 1,
        "why": "Change the factor being investigated."
      },
      {
        "q": "Why repeat a test?",
        "a": [
          "Guarantee your prediction",
          "Avoid recording",
          "Check consistency"
        ],
        "correct": 2,
        "why": "Repeats help check reliability."
      },
      {
        "q": "What supports a conclusion?",
        "a": [
          "Results",
          "Only a prediction",
          "A guess"
        ],
        "correct": 0,
        "why": "Conclusions use observations and measurements."
      },
      {
        "q": "Variable deliberately changed?",
        "a": [
          "Measured result",
          "Control variable",
          "Independent variable"
        ],
        "correct": 2,
        "why": "It is the factor changed."
      },
      {
        "q": "What stays the same when comparing paper absorbency?",
        "a": [
          "Paper size",
          "Paper type",
          "Amount absorbed"
        ],
        "correct": 0,
        "why": "Paper type changes."
      },
      {
        "q": "Why use same measuring tool?",
        "a": [
          "Change results",
          "Improve consistency",
          "Guarantee prediction"
        ],
        "correct": 1,
        "why": "Consistent measurement helps comparison."
      },
      {
        "q": "Measurable result for ice melting?",
        "a": [
          "Notebook colour",
          "Scientist name",
          "Time until melting"
        ],
        "correct": 2,
        "why": "Time is measurable."
      },
      {
        "q": "What is a prediction?",
        "a": [
          "What you think will happen",
          "A result already measured",
          "Equipment list"
        ],
        "correct": 0,
        "why": "It comes before testing."
      },
      {
        "q": "If a result looks unusual?",
        "a": [
          "Make one up",
          "Repeat and check method",
          "Delete without reason"
        ],
        "correct": 1,
        "why": "Repeats check reliability."
      },
      {
        "q": "Which conclusion uses evidence?",
        "a": [
          "A wins because I like it.",
          "All paper is the same.",
          "A absorbed 15 mL and B 9 mL, so A absorbed more."
        ],
        "correct": 2,
        "why": "It uses measured data."
      }
    ],
    "challenge": "Plan a fair test comparing water absorbed by different paper types.",
    "model": "Keep size, water amount and time the same. Change paper type and measure absorption.",
    "extension": "Plan an absorbency test: question, prediction, changed variable, controls, measurement and repeats.",
    "extensionModel": "Question: Which paper type absorbs more water? Prediction: I think paper A may absorb more. Change paper type. Keep piece size, water amount and contact time equal. Measure the water absorbed and repeat to check consistency."
  }
];
const EARLY_VISUALS={
  "count": [
    "line",
    [
      -4,
      -2,
      0,
      2,
      4
    ],
    "Count in twos across zero"
  ],
  "numberline": [
    "line",
    [
      -10,
      -5,
      0,
      5,
      10
    ],
    "Four equal gaps of 5"
  ],
  "linear": [
    "line",
    [
      14,
      20,
      26,
      32
    ],
    "Each jump adds 6"
  ],
  "square": [
    "squares",
    [
      1,
      2,
      3,
      4
    ],
    "Equal rows and columns"
  ],
  "patternreason": [
    "sticks",
    [
      1,
      2,
      3,
      4
    ],
    "Each new square shares a side"
  ],
  "negative": [
    "line",
    [
      -6,
      -2,
      0,
      1
    ],
    "Temperature: fall 4, rise 7"
  ],
  "place": [
    "place",
    [
      "604082",
      "600,000 + 4,000 + 80 + 2"
    ],
    "Digits hold different values"
  ],
  "compare": [
    "compare",
    [
      "562047",
      "562407",
      3
    ],
    "First differing digit: hundreds"
  ],
  "powers": [
    "shift",
    [
      "3406",
      "34060"
    ],
    "Multiply by 10: each digit shifts one place left"
  ],
  "inversepowers": [
    "flow",
    [
      "530",
      "× 100",
      "53,000",
      "÷ 10",
      "5,300"
    ],
    "Reverse the operations in reverse order"
  ],
  "units": [
    "flow",
    [
      "2 hours",
      "× 60",
      "120 min",
      "+ 15",
      "135 min"
    ],
    "Convert to the same unit"
  ],
  "seconds": [
    "bars",
    [
      128,
      119
    ],
    "128 seconds versus 119 seconds"
  ],
  "calendar": [
    "calendar",
    [
      3,
      10
    ],
    "Seven days later"
  ],
  "analogue": [
    "clock",
    [
      2,
      35
    ],
    "2:35: minute hand at 7, hour hand between 2 and 3"
  ],
  "clock": [
    "clock",
    [
      3,
      15
    ],
    "3:15 pm = 15:15"
  ],
  "daynight": [
    "timeline",
    [
      495,
      730,
      1125
    ],
    "08:15 → 12:10 → 18:45"
  ],
  "timeline": [
    "timeline",
    [
      805,
      840,
      850
    ],
    "13:25 → 14:00 → 14:10"
  ],
  "table": [
    "timeline",
    [
      585,
      600,
      620
    ],
    "09:45 → 10:00 → 10:20"
  ],
  "busgrid": [
    "table",
    [
      [
        "Park",
        "08:05",
        "08:25"
      ],
      [
        "School",
        "08:20",
        "08:42"
      ],
      [
        "Pier",
        "08:45",
        "09:00"
      ]
    ],
    "Follow one service column"
  ],
  "journey": [
    "timeline",
    [
      490,
      502,
      510,
      535
    ],
    "08:10 → walk → wait → bus → 08:55"
  ],
  "missing": [
    "flow",
    [
      "□ + 28",
      "= 71",
      "71 − 28",
      "= 43"
    ],
    "Use the inverse to find the missing number"
  ],
  "equations": [
    "balance",
    [
      "38 + 27",
      "40 + 25",
      "65"
    ],
    "Both sides have equal value"
  ],
  "partition": [
    "place",
    [
      "4205",
      "3,000 + 1,200 + 5"
    ],
    "Regroup without changing the total"
  ],
  "add": [
    "column",
    [
      "28746",
      "13985",
      "42731",
      "+"
    ],
    "Align digits; regroup from right to left"
  ],
  "subtract": [
    "column",
    [
      "20004",
      "8759",
      "11245",
      "−"
    ],
    "Regroup across zeros and check by addition"
  ],
  "regroup": [
    "column",
    [
      "402",
      "176",
      "226",
      "−"
    ],
    "Correct the error, then check 226 + 176 = 402"
  ],
  "estimate": [
    "flow",
    [
      "398 + 246",
      "≈ 400 + 250",
      "650",
      "Exact",
      "644"
    ],
    "Estimate first, then compensate"
  ],
  "wordproblems": [
    "flow",
    [
      "2,480",
      "− 675",
      "1,805",
      "+ 540",
      "2,345"
    ],
    "Read each change in order"
  ],
  "parity": [
    "pairs",
    [
      7,
      9
    ],
    "Two unpaired objects make a pair"
  ],
  "prove": [
    "pairs",
    [
      8,
      5
    ],
    "A counterexample: 8 + 5 = 13"
  ],
  "u1": [
    "shape",
    [],
    "Rectangle: four right angles and two symmetry lines"
  ],
  "u3": [
    "column",
    [
      "468",
      "157",
      "625",
      "+"
    ],
    "Regroup and check by subtraction"
  ],
  "u4": [
    "array",
    [
      3,
      4
    ],
    "3 × 4 = 12; 3 and 4 are factors"
  ],
  "u7": [
    "chance",
    [
      3,
      1
    ],
    "Three red counters, one blue counter"
  ],
  "u14": [
    "skeleton",
    [],
    "Skull, rib cage, backbone and joints"
  ],
  "u16": [
    "flow",
    [
      "Battery",
      "Electrical transfer",
      "Torch",
      "Light + warming"
    ],
    "Energy is transferred, not created"
  ],
  "u17": [
    "fair",
    [],
    "Change paper type; keep size, water and time equal"
  ]
};
const EARLY_WORDS={
  "family": [
    "belonging",
    "A feeling of being included",
    "respect",
    "Treating others kindly",
    "tradition",
    "An activity passed on or repeated"
  ],
  "communityvocab": [
    "context",
    "The surrounding words and sentences",
    "restore",
    "Bring back to good condition",
    "contribution",
    "Something given to help"
  ],
  "sport": [
    "verb pattern",
    "The form a verb takes after another verb",
    "perseverance",
    "Keeping going when something is hard",
    "encourage",
    "Give someone confidence"
  ],
  "profile": [
    "profile",
    "A description of a person's actions and qualities",
    "setback",
    "A difficulty that delays progress",
    "evidence",
    "A detail supporting an idea"
  ],
  "interview": [
    "open question",
    "A question inviting a detailed response",
    "follow-up",
    "A question that builds on an answer",
    "notes",
    "Short records of key details"
  ],
  "interviewreport": [
    "third person",
    "Writing about someone using names or pronouns",
    "quotation",
    "The speaker's exact words",
    "summary",
    "A shorter account of main ideas"
  ],
  "leaflet": [
    "heading",
    "A label showing the subject",
    "invitation",
    "A request to join an activity",
    "instruction",
    "A direction explaining what to do"
  ],
  "story": [
    "inference",
    "An idea supported by clues",
    "symbol",
    "An object representing an idea",
    "theme",
    "A central message"
  ],
  "storycraft": [
    "viewpoint",
    "The perspective from which a story is told",
    "turning point",
    "An event that changes the outcome",
    "resolution",
    "How a problem is solved"
  ],
  "project": [
    "chronological",
    "In time order",
    "routine",
    "A regular pattern of actions",
    "impact",
    "The effect an action has"
  ],
  "purpose": [
    "audience",
    "The intended reader or listener",
    "viewpoint",
    "A position or belief",
    "persuade",
    "Try to convince someone"
  ],
  "factopinion": [
    "fact",
    "Something that can be checked",
    "opinion",
    "A belief or judgement",
    "limitation",
    "A boundary on what evidence can show"
  ],
  "reasons": [
    "argument",
    "A viewpoint supported by reasons",
    "example",
    "A specific illustration",
    "explanation",
    "Shows how or why something works"
  ],
  "devices": [
    "rhetorical question",
    "A question inviting reflection",
    "emotive language",
    "Words appealing to feelings",
    "repetition",
    "Repeating words for effect"
  ],
  "language": [
    "modal verb",
    "A verb expressing possibility or obligation",
    "tone",
    "The attitude conveyed by language",
    "precision",
    "Being exact and clear"
  ],
  "counter": [
    "objection",
    "A reason someone disagrees",
    "concession",
    "Acknowledging another viewpoint",
    "compromise",
    "An agreed adjustment"
  ],
  "cohesion": [
    "cohesion",
    "How ideas connect",
    "connective",
    "A word or phrase linking ideas",
    "paragraph",
    "A group of related sentences"
  ],
  "speech": [
    "direct address",
    "Speaking directly to listeners",
    "call to action",
    "A request for the audience to act",
    "rhythm",
    "The pattern and flow of speech"
  ],
  "letter": [
    "salutation",
    "A greeting at the start of a letter",
    "reason",
    "An explanation supporting a request",
    "sign-off",
    "A conventional closing"
  ],
  "editing": [
    "revision",
    "Improving meaning and structure",
    "proofreading",
    "Checking spelling and punctuation",
    "exaggeration",
    "Making a claim stronger than evidence supports"
  ],
  "u8": [
    "retrieval",
    "Finding stated information",
    "inference",
    "An idea drawn from clues",
    "evidence",
    "A detail supporting an answer"
  ],
  "u9": [
    "context clue",
    "A nearby detail helping explain a word",
    "synonym",
    "A word with a similar meaning",
    "precise verb",
    "A verb describing an action accurately"
  ],
  "u10": [
    "adjective",
    "A word describing a noun",
    "adverb",
    "A word modifying a verb or other word",
    "past continuous",
    "Was or were followed by an -ing verb"
  ],
  "u11": [
    "contraction",
    "A shortened form with missing letters",
    "possession",
    "Showing that something belongs to someone",
    "direct speech",
    "A speaker's exact words"
  ],
  "u12": [
    "prefix",
    "Letters added before a base word",
    "homophone",
    "Words sounding alike with different meanings",
    "base word",
    "A word to which an affix is added"
  ],
  "u13": [
    "paragraph",
    "A group of connected sentences",
    "purpose",
    "Why a text was written",
    "audience",
    "The intended reader"
  ]
};

const EARLY_DECKS=[];
function earlyQuiz(q){return {prompt:q.q,a:q.a.slice(),correct:q.correct,why:q.why}}
function earlyRegister(){
 const all=[...T1A_UNITS.flatMap(g=>g.lessons.map((id,i)=>({u:T1A_LESSONS.find(x=>x.id===id),unit:g.title,number:i+1,term:"Term 1A"}))),...EARLY_LEGACY.map((u,i)=>({u,unit:u.topic,number:1,term:u.id==="u14"?"Term 1A":u.id==="u17"?"Term 1A & 1B":"Term 1B"}))];
 for(const {u,unit,number,term} of all){
  if(!u||TEACH_DECKS.some(d=>d.id===u.id))continue;
  const key=u.id.replace(/^t1a/,""),v=EARLY_VISUALS[key],words=EARLY_WORDS[key];
  const d={id:u.id,title:u.title,subject:u.s,unit,number,term,goal:u.goal||u.lesson,concept:u.lesson,problem:u.example,steps:[u.lesson,u.example,u.model],recall:earlyQuiz(u.qs[0]),guided:earlyQuiz(u.qs[4]),misconception:u.s==="Maths"?"Do not guess from the appearance of a number. Show a method, label units when needed and check the result.":u.s==="Science"?"Use evidence to support explanations. A prediction is not a measured result.":"Give specific evidence or a relevant example. Check the meaning of each sentence.",task:u.challenge,answer:u.model,early:true,source:u,visual:v};
  if(u.s==="English"){
   const p=u.readingQuestions,task=(id,title,pair)=>({id,title,prompt:pair[0],model:pair[1]});
   const w=Array.from({length:3},(_,i)=>[words[i*2],words[i*2+1]]);
   const e={id:u.id,title:u.title,scene:"school",words:w,passage:u.readingText,focus:w[0][0],tip:u.lesson,before:"A brief answer with no explanation.",after:u.model,retrieval:task("read1","Read and retrieve",p[0]),inference:task("read2","Read, infer and explain",p[1]),tasks:[
    task("w1","Vocabulary in context",["Choose two words from the vocabulary cards. Define them in your own words and use each in a complete sentence.","Accurate meanings and sentences that show the words in context. "+w.map(x=>x.join(": ")).join("; ")]),
    task("w2","Analyse the model",["Reread the worked example. Identify one feature that helps meet the learning objective and explain its effect.",u.lesson+" Example: "+u.example]),
    task("w3","Guided response",[u.challenge,u.model]),
    task("w4","Independent application",[u.extension,u.extensionModel]),
    task("w5","Sentence improvement",["Choose a sentence from your guided response. Rewrite it with a more precise detail or clearer explanation.","Compare the original and improved sentences: preserve the meaning, add specific detail and check punctuation."]),
    task("w6","Plan your extended response",["Plan the following task in short notes: "+p[2][0],"Organise your ideas in a logical order. "+p[2][1]]),
    task("w7","Extended writing",p[2]),
    task("w8","Reflect on your writing",["Identify two specific improvements you made while editing. Explain why they help your reader.","Name a change to meaning, evidence, organisation, vocabulary or accuracy, and explain its effect."])
   ]};
   ENGLISH_WRITING_DECKS.push(e);d.english=e;
  }
  TEACH_DECKS.push(d);EARLY_DECKS.push(d);
 }
}
earlyRegister();
function earlySlides(d){
 const u=d.source,quiz=(i,tag,title)=>({type:"quiz",tag,title,q:earlyQuiz(u.qs[i])}),step=(title,i)=>({type:"earlyVisual",tag:"I do · Watch the model",title,step:i}),write=(t,tag)=>({type:"engWrite",tag,title:t.title,task:t,extra:d.english}),transfer=(title,tag,pair)=>({type:"transfer",tag,title,task:pair[0],answer:pair[1]});
 if(d.subject==="English"){
  const e=d.english,w=e.tasks;
  return [
   {type:"intro",tag:"Welcome",title:d.title,extra:e},quiz(0,"Retrieval starter","Think before you begin"),
   {type:"engVocab",tag:"Vocabulary",title:"Words to explore",extra:e},write(w[0],"Vocabulary · Write"),
   {type:"earlyConcept",tag:"Learn",title:"The writer's toolkit"},
   {type:"earlyModelText",tag:"I do · Read the model",title:"Read like a writer"},
   write(w[1],"We do · Analyse"),quiz(2,"Check understanding","Spot the skill"),
   write(w[2],"We do · Guided writing"),
   {type:"engRead",tag:"Reading",title:"Read a new text",extra:e},write(e.retrieval,"Reading · Respond"),write(e.inference,"Reading · Explain"),
   {type:"earlyThink",tag:"Think aloud",title:"From detail to explanation"},quiz(4,"Check understanding","Apply the skill"),
   write(w[3],"You do · Independent writing"),write(w[4],"You do · Improve a sentence"),
   {type:"earlyConcept",tag:"Remember",title:"Use the learning goal to check your writing"},write(w[5],"You do · Plan"),
   {type:"earlyChecklist",tag:"Success criteria",title:"What will a strong response include?"},write(w[6],"You do · Extended writing"),
   {type:"engCompare",tag:"Compare with guidance",title:"Review your draft",task:w[6],extra:e},
   {type:"engEdit",tag:"Edit and improve",title:"Polish your draft",task:w[6],extra:e},write(w[7],"Reflect · Explain"),
   quiz(8,"Exit check","One final question"),{type:"finish",tag:"Ready",title:"Return to independent practice"}
  ];
 }
 const p=u.writtenPractice||[[u.challenge,u.model],[u.extension,u.extensionModel],[u.challenge,u.model],[u.extension,u.extensionModel],[u.extension,u.extensionModel]];
 const slides=[{type:"intro",tag:"Welcome",title:d.title},quiz(0,"Retrieval starter","Warm up"),{type:"earlyConcept",tag:"Learn",title:"The key idea"},step("Watch the model appear",0),step("Follow the next part",1),step("Explain the complete model",2),quiz(3,"We do · Check","Your turn"),transfer("Try a new example","We do · Work it out",p[0]),quiz(5,"We do · Check","Apply the method"),{type:"earlyThink",tag:"Reasoning",title:"Explain why it works"},transfer("Apply your learning","You do · Written practice",p[1]),transfer("Solve a problem","You do · Independent work",p[2]),quiz(7,"Check understanding","Think carefully"),transfer("Reason and explain","You do · Explain",p[3]),{type:"earlyChecklist",tag:"Self-check",title:"Check your method"},transfer("Independent challenge","You do · Extend",p[4]),quiz(9,"Exit check","One final question"),{type:"finish",tag:"Ready",title:"Return to independent practice"}];
 if(d.subject==="Science")return slides.filter((_,i)=>![11,13,15].includes(i));
 // Legacy Maths revision has only two genuinely distinct written challenges; omit repeated task slides.
 if(!u.writtenPractice)return slides.filter((_,i)=>![11,13,15].includes(i));
 return slides;
}
