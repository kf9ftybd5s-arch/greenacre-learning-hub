"use strict";
// Original supplementary learning based on teacher-confirmed Term 1A units.
const T1A_UNITS=[
  {
    "id": "t1am1",
    "s": "Maths",
    "title": "Numbers and the number system",
    "hours": "9 learning hours",
    "lessons": [
      "t1acount",
      "t1anumberline",
      "t1alinear",
      "t1asquare",
      "t1apatternreason",
      "t1anegative",
      "t1aplace",
      "t1acompare",
      "t1apowers",
      "t1ainversepowers"
    ]
  },
  {
    "id": "t1am2",
    "s": "Maths",
    "title": "Time and timetables",
    "hours": "6 learning hours",
    "lessons": [
      "t1aunits",
      "t1aseconds",
      "t1acalendar",
      "t1aanalogue",
      "t1aclock",
      "t1adaynight",
      "t1atimeline",
      "t1atable",
      "t1abusgrid",
      "t1ajourney"
    ]
  },
  {
    "id": "t1am3",
    "s": "Maths",
    "title": "Addition and subtraction of whole numbers",
    "hours": "10 learning hours",
    "lessons": [
      "t1amissing",
      "t1aequations",
      "t1apartition",
      "t1aadd",
      "t1asubtract",
      "t1aregroup",
      "t1aestimate",
      "t1awordproblems",
      "t1aparity",
      "t1aprove"
    ]
  },
  {
    "id": "t1ae1",
    "s": "English",
    "title": "Our community",
    "hours": "6–9 learning hours",
    "lessons": [
      "t1afamily",
      "t1asport",
      "t1ainterview",
      "t1aleaflet",
      "t1astory",
      "t1aproject"
    ]
  },
  {
    "id": "t1aep",
    "s": "English",
    "title": "Persuasive writing",
    "hours": "Teacher-confirmed writing topic",
    "lessons": [
      "t1apurpose",
      "t1adevices",
      "t1aletter"
    ]
  }
];
const T1A_LESSONS=[
  {
    "id": "t1acount",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Counting across zero",
    "goal": "Count forwards and backwards in equal steps.",
    "lesson": "Move right to increase and left to decrease. Zero separates positive and negative numbers.",
    "example": "−4, −2, 0, 2, 4: add 2 each time.",
    "challenge": "Count backwards from 7 in steps of 3, writing six terms.",
    "model": "7, 4, 1, −2, −5, −8.",
    "extension": "Invent a six-term sequence crossing zero and explain its rule.",
    "extensionModel": "Example: −9, −5, −1, 3, 7, 11; add 4.",
    "qs": [
      {
        "q": "Next: −3, −2, −1, 0",
        "a": [
          "1",
          "−2",
          "2"
        ],
        "correct": 0,
        "why": "Add one."
      },
      {
        "q": "Next: 5, 3, 1, −1",
        "a": [
          "−2",
          "−3",
          "1"
        ],
        "correct": 1,
        "why": "Subtract two."
      },
      {
        "q": "One less than zero?",
        "a": [
          "1",
          "0",
          "−1"
        ],
        "correct": 2,
        "why": "Move one step left."
      },
      {
        "q": "Count by 3 from −6. Third term, including −6?",
        "a": [
          "0",
          "−3",
          "3"
        ],
        "correct": 0,
        "why": "−6, −3, 0."
      },
      {
        "q": "Next: 12, 8, 4, 0",
        "a": [
          "−8",
          "−4",
          "4"
        ],
        "correct": 1,
        "why": "Subtract four."
      },
      {
        "q": "Missing: −8, −4, __, 4",
        "a": [
          "−2",
          "8",
          "0"
        ],
        "correct": 2,
        "why": "Add four."
      },
      {
        "q": "5 more than −2?",
        "a": [
          "3",
          "−7",
          "7"
        ],
        "correct": 0,
        "why": "Move five steps right."
      },
      {
        "q": "6 less than 2?",
        "a": [
          "−8",
          "−4",
          "8"
        ],
        "correct": 1,
        "why": "Move six steps left."
      },
      {
        "q": "Next: −15, −10, −5, 0",
        "a": [
          "−5",
          "10",
          "5"
        ],
        "correct": 2,
        "why": "Add five."
      },
      {
        "q": "Missing: 9, 5, 1, __, −7",
        "a": [
          "−3",
          "−1",
          "3"
        ],
        "correct": 0,
        "why": "Subtract four."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1"
  },
  {
    "id": "t1alinear",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Linear sequences and rules",
    "goal": "Recognise constant differences and describe term-to-term rules.",
    "lesson": "A linear sequence has the same difference between neighbouring terms.",
    "example": "14, 20, 26, 32: each term is 6 more than the previous one.",
    "challenge": "Find the rule and next two terms: 31, 24, 17, 10.",
    "model": "Subtract 7; 3, −4.",
    "extension": "Invent a linear sequence with a missing middle term. Explain how to recover it.",
    "extensionModel": "8, 13, __, 23: add 5, so 18.",
    "qs": [
      {
        "q": "Rule: 4, 9, 14, 19",
        "a": [
          "Add 5",
          "Add 4",
          "Double"
        ],
        "correct": 0,
        "why": "The difference is five."
      },
      {
        "q": "Next: 18, 24, 30, 36",
        "a": [
          "48",
          "42",
          "40"
        ],
        "correct": 1,
        "why": "Add six."
      },
      {
        "q": "Rule: 40, 32, 24, 16",
        "a": [
          "Subtract 4",
          "Halve",
          "Subtract 8"
        ],
        "correct": 2,
        "why": "The difference is −8."
      },
      {
        "q": "Missing: 3, 10, __, 24",
        "a": [
          "17",
          "14",
          "20"
        ],
        "correct": 0,
        "why": "Add seven."
      },
      {
        "q": "Which is linear?",
        "a": [
          "1, 4, 9, 16",
          "2, 6, 10, 14",
          "1, 2, 4, 8"
        ],
        "correct": 1,
        "why": "Only the first has a constant difference."
      },
      {
        "q": "Start at 11, add 9. Fourth term?",
        "a": [
          "29",
          "47",
          "38"
        ],
        "correct": 2,
        "why": "11, 20, 29, 38."
      },
      {
        "q": "Next: −2, 2, 6, 10",
        "a": [
          "14",
          "12",
          "16"
        ],
        "correct": 0,
        "why": "Add four."
      },
      {
        "q": "Missing: 35, 30, __, 20",
        "a": [
          "28",
          "25",
          "15"
        ],
        "correct": 1,
        "why": "Subtract five."
      },
      {
        "q": "Rule: −9, −6, −3, 0",
        "a": [
          "Subtract 3",
          "Add 6",
          "Add 3"
        ],
        "correct": 2,
        "why": "Each difference is three."
      },
      {
        "q": "Which follows subtract 6?",
        "a": [
          "21, 15, 9, 3",
          "21, 16, 11, 6",
          "21, 27, 33, 39"
        ],
        "correct": 0,
        "why": "Each term decreases by six."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1"
  },
  {
    "id": "t1asquare",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Non-linear sequences and square numbers",
    "goal": "Explore changing differences and square arrays.",
    "lesson": "Non-linear sequences have changing differences. A square number counts objects in equal rows and columns.",
    "example": "1, 4, 9, 16, 25: the differences are 3, 5, 7, 9. A 4 by 4 array has 16 objects.",
    "challenge": "Draw the first four square arrays and record their differences.",
    "model": "1, 4, 9, 16; differences 3, 5, 7.",
    "extension": "Predict the next two square numbers after 36 and explain using arrays.",
    "extensionModel": "7 × 7 = 49; 8 × 8 = 64.",
    "qs": [
      {
        "q": "Which is a square number?",
        "a": [
          "25",
          "20",
          "27"
        ],
        "correct": 0,
        "why": "5 × 5 = 25."
      },
      {
        "q": "Dots in a 6 by 6 array?",
        "a": [
          "30",
          "36",
          "12"
        ],
        "correct": 1,
        "why": "Six rows of six."
      },
      {
        "q": "Next square after 16?",
        "a": [
          "20",
          "32",
          "25"
        ],
        "correct": 2,
        "why": "5 × 5 = 25."
      },
      {
        "q": "Missing: 1, 4, __, 16",
        "a": [
          "9",
          "8",
          "12"
        ],
        "correct": 0,
        "why": "3 × 3 = 9."
      },
      {
        "q": "Difference between 9 and 16?",
        "a": [
          "9",
          "7",
          "5"
        ],
        "correct": 1,
        "why": "16 − 9 = 7."
      },
      {
        "q": "Which is non-linear?",
        "a": [
          "2, 4, 6, 8",
          "5, 10, 15, 20",
          "1, 4, 9, 16"
        ],
        "correct": 2,
        "why": "Square differences change."
      },
      {
        "q": "8 × 8",
        "a": [
          "64",
          "16",
          "56"
        ],
        "correct": 0,
        "why": "Eight rows of eight."
      },
      {
        "q": "Next: 2, 4, 8, 16",
        "a": [
          "20",
          "32",
          "24"
        ],
        "correct": 1,
        "why": "Double each term."
      },
      {
        "q": "Which array has 49 dots?",
        "a": [
          "6 by 8",
          "5 by 9",
          "7 by 7"
        ],
        "correct": 2,
        "why": "7 × 7 = 49."
      },
      {
        "q": "Difference between 25 and 36?",
        "a": [
          "11",
          "10",
          "9"
        ],
        "correct": 0,
        "why": "36 − 25 = 11."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1"
  },
  {
    "id": "t1anegative",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Negative numbers in context",
    "goal": "Read, write and compare negative numbers in real situations.",
    "lesson": "Negative numbers lie below zero. They can describe temperatures and positions below a reference level.",
    "example": "−2°C falls by 4°C to −6°C, then rises by 7°C to 1°C.",
    "challenge": "A lift starts at floor 2 and travels down 5 floors. Draw a number line.",
    "model": "Floor −3, with ground floor numbered zero.",
    "extension": "Create two temperature problems that cross zero and solve them.",
    "extensionModel": "−5°C rises 8°C to 3°C; 4°C falls 7°C to −3°C.",
    "qs": [
      {
        "q": "Which is coldest?",
        "a": [
          "−7°C",
          "−2°C",
          "1°C"
        ],
        "correct": 0,
        "why": "−7 is the smallest number."
      },
      {
        "q": "Which is below zero?",
        "a": [
          "0",
          "−4",
          "4"
        ],
        "correct": 1,
        "why": "Negative numbers are below zero."
      },
      {
        "q": "−3°C rises 5°C. New temperature?",
        "a": [
          "−8°C",
          "8°C",
          "2°C"
        ],
        "correct": 2,
        "why": "−3 + 5 = 2."
      },
      {
        "q": "Floor 1 down 4 floors?",
        "a": [
          "−3",
          "−5",
          "3"
        ],
        "correct": 0,
        "why": "1 − 4 = −3."
      },
      {
        "q": "Which is greater?",
        "a": [
          "−10",
          "−2",
          "−8"
        ],
        "correct": 1,
        "why": "−2 is nearest zero."
      },
      {
        "q": "Order −3, 2, 0 smallest first.",
        "a": [
          "2, 0, −3",
          "0, −3, 2",
          "−3, 0, 2"
        ],
        "correct": 2,
        "why": "Negative, zero, positive."
      },
      {
        "q": "3°C falls 9°C.",
        "a": [
          "−6°C",
          "12°C",
          "6°C"
        ],
        "correct": 0,
        "why": "3 − 9 = −6."
      },
      {
        "q": "A diver is 5 m below sea level.",
        "a": [
          "0 m",
          "−5 m",
          "5 m"
        ],
        "correct": 1,
        "why": "Below the reference is negative."
      },
      {
        "q": "Difference from −4°C to 3°C?",
        "a": [
          "1°C",
          "−7°C",
          "7°C"
        ],
        "correct": 2,
        "why": "Four to zero then three."
      },
      {
        "q": "Opposite of −12?",
        "a": [
          "12",
          "−24",
          "0"
        ],
        "correct": 0,
        "why": "Same distance from zero on the other side."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1"
  },
  {
    "id": "t1aplace",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Place value to one million",
    "goal": "Read, write and partition whole numbers up to 1,000,000.",
    "lesson": "Each position represents a power of ten. Zero holds an empty position.",
    "example": "604,082 = 600,000 + 4,000 + 80 + 2.",
    "challenge": "Write 709,045 in words and expanded form.",
    "model": "Seven hundred and nine thousand and forty-five; 700,000 + 9,000 + 40 + 5.",
    "extension": "Use 0, 1, 3, 5, 7, 9 once each to make the greatest and smallest six-digit numbers.",
    "extensionModel": "975,310 and 103,579; the first digit cannot be zero.",
    "qs": [
      {
        "q": "Value of 7 in 372,415?",
        "a": [
          "70,000",
          "7,000",
          "700"
        ],
        "correct": 0,
        "why": "Ten thousands."
      },
      {
        "q": "Write 400,000 + 8,000 + 60 + 3.",
        "a": [
          "408,603",
          "408,063",
          "480,063"
        ],
        "correct": 1,
        "why": "Place the digits correctly."
      },
      {
        "q": "Which is one million?",
        "a": [
          "100,000",
          "10,000",
          "1,000,000"
        ],
        "correct": 2,
        "why": "One followed by six zeros."
      },
      {
        "q": "Value of 9 in 915,042?",
        "a": [
          "900,000",
          "90,000",
          "9,000"
        ],
        "correct": 0,
        "why": "Hundred thousands."
      },
      {
        "q": "Which is greatest?",
        "a": [
          "450,203",
          "504,203",
          "504,023"
        ],
        "correct": 1,
        "why": "Compare left to right."
      },
      {
        "q": "How many tens in 340?",
        "a": [
          "3",
          "340",
          "34"
        ],
        "correct": 2,
        "why": "340 ÷ 10 = 34."
      },
      {
        "q": "Six hundred thousand and twelve?",
        "a": [
          "600,012",
          "60,012",
          "612,000"
        ],
        "correct": 0,
        "why": "Zero holds empty places."
      },
      {
        "q": "Hundreds digit of 826,419?",
        "a": [
          "6",
          "4",
          "1"
        ],
        "correct": 1,
        "why": "Third from the right."
      },
      {
        "q": "Smallest six-digit whole number?",
        "a": [
          "999,999",
          "10,000",
          "100,000"
        ],
        "correct": 2,
        "why": "Six digits start at 100,000."
      },
      {
        "q": "1,000 more than 399,500?",
        "a": [
          "400,500",
          "399,600",
          "409,500"
        ],
        "correct": 0,
        "why": "Add one thousand."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1"
  },
  {
    "id": "t1apowers",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Multiplying and dividing by 10 and 100",
    "goal": "Use place value to multiply and divide whole numbers.",
    "lesson": "Multiplication by 10 or 100 makes each digit worth ten or one hundred times as much. Division reverses this.",
    "example": "3,406 × 10 = 34,060. The digits move one place towards greater value.",
    "challenge": "Explain why 405 × 100 = 40,500.",
    "model": "Digits move two places towards greater value; zeros hold empty positions.",
    "extension": "Write four inverse facts using 72, 720 and 7,200.",
    "extensionModel": "72 × 10 = 720; 720 ÷ 10 = 72; 72 × 100 = 7,200; 7,200 ÷ 100 = 72.",
    "qs": [
      {
        "q": "46 × 10",
        "a": [
          "460",
          "4,600",
          "56"
        ],
        "correct": 0,
        "why": "Multiply by ten."
      },
      {
        "q": "305 × 100",
        "a": [
          "305,000",
          "30,500",
          "3,050"
        ],
        "correct": 1,
        "why": "Multiply by one hundred."
      },
      {
        "q": "8,200 ÷ 100",
        "a": [
          "820",
          "8",
          "82"
        ],
        "correct": 2,
        "why": "Divide by one hundred."
      },
      {
        "q": "960 ÷ 10",
        "a": [
          "96",
          "9,600",
          "960"
        ],
        "correct": 0,
        "why": "Divide by ten."
      },
      {
        "q": "1,004 × 10",
        "a": [
          "100,400",
          "10,040",
          "10,004"
        ],
        "correct": 1,
        "why": "Each digit is worth ten times as much."
      },
      {
        "q": "70 × 100",
        "a": [
          "700",
          "70,000",
          "7,000"
        ],
        "correct": 2,
        "why": "Multiply by one hundred."
      },
      {
        "q": "54,000 ÷ 100",
        "a": [
          "540",
          "5,400",
          "54"
        ],
        "correct": 0,
        "why": "Divide by one hundred."
      },
      {
        "q": "Which changes 65 to 6,500?",
        "a": [
          "÷ 100",
          "× 100",
          "× 10"
        ],
        "correct": 1,
        "why": "One hundred times larger."
      },
      {
        "q": "__ × 10 = 7,080",
        "a": [
          "78",
          "7,800",
          "708"
        ],
        "correct": 2,
        "why": "7,080 ÷ 10."
      },
      {
        "q": "9,000 ÷ 10 ÷ 10",
        "a": [
          "90",
          "900",
          "9"
        ],
        "correct": 0,
        "why": "Divide by one hundred overall."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1"
  },
  {
    "id": "t1aunits",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Units of time",
    "goal": "Use and convert familiar units of time.",
    "lesson": "60 seconds = 1 minute; 60 minutes = 1 hour; 24 hours = 1 day; 7 days = 1 week.",
    "example": "2 h 15 min = 120 + 15 = 135 min.",
    "challenge": "Convert 3 minutes 25 seconds into seconds.",
    "model": "3 × 60 + 25 = 205 seconds.",
    "extension": "Plan four activities and calculate their total time in minutes.",
    "extensionModel": "Example: 20 + 15 + 45 + 30 = 110 minutes.",
    "qs": [
      {
        "q": "Seconds in a minute?",
        "a": [
          "60",
          "100",
          "24"
        ],
        "correct": 0,
        "why": "A minute contains 60 seconds."
      },
      {
        "q": "Minutes in 2 hours?",
        "a": [
          "90",
          "120",
          "100"
        ],
        "correct": 1,
        "why": "2 × 60."
      },
      {
        "q": "Hours in 2 days?",
        "a": [
          "24",
          "60",
          "48"
        ],
        "correct": 2,
        "why": "2 × 24."
      },
      {
        "q": "Days in 3 weeks?",
        "a": [
          "21",
          "14",
          "30"
        ],
        "correct": 0,
        "why": "3 × 7."
      },
      {
        "q": "Best unit for a sneeze?",
        "a": [
          "Weeks",
          "Seconds",
          "Hours"
        ],
        "correct": 1,
        "why": "A sneeze is brief."
      },
      {
        "q": "90 minutes equals?",
        "a": [
          "1 h 9 min",
          "2 h",
          "1 h 30 min"
        ],
        "correct": 2,
        "why": "60 + 30."
      },
      {
        "q": "4 minutes in seconds?",
        "a": [
          "240",
          "400",
          "120"
        ],
        "correct": 0,
        "why": "4 × 60."
      },
      {
        "q": "1 h 5 min equals?",
        "a": [
          "55 min",
          "65 min",
          "105 min"
        ],
        "correct": 1,
        "why": "60 + 5."
      },
      {
        "q": "Best unit for a school holiday?",
        "a": [
          "Seconds",
          "Minutes",
          "Days"
        ],
        "correct": 2,
        "why": "Holidays span days."
      },
      {
        "q": "180 seconds equals?",
        "a": [
          "3 minutes",
          "18 minutes",
          "2 minutes"
        ],
        "correct": 0,
        "why": "180 ÷ 60."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2"
  },
  {
    "id": "t1aclock",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Analogue, digital and 24-hour clocks",
    "goal": "Tell time and convert 12-hour and 24-hour notation.",
    "lesson": "The minute hand moves five minutes per numeral. The hour hand moves between numbers. Afternoon hours 1–11 pm become 13–23.",
    "example": "Quarter past three in the afternoon = 3:15 pm = 15:15. Midnight = 00:00; midday = 12:00.",
    "challenge": "Draw clock faces for 08:45 and 18:20. Write their 12-hour times.",
    "model": "8:45 am and 6:20 pm. Minute hands point to 9 and 4 respectively.",
    "extension": "Explain 12 am and 12 pm with two examples.",
    "extensionModel": "12 am is midnight; 12 pm is midday.",
    "qs": [
      {
        "q": "Quarter past eight in the morning?",
        "a": [
          "08:15",
          "08:45",
          "08:30"
        ],
        "correct": 0,
        "why": "Quarter past = 15 minutes after."
      },
      {
        "q": "18:30 in 12-hour time?",
        "a": [
          "6:30 am",
          "6:30 pm",
          "8:30 pm"
        ],
        "correct": 1,
        "why": "Subtract twelve."
      },
      {
        "q": "7:45 pm in 24-hour time?",
        "a": [
          "07:45",
          "17:45",
          "19:45"
        ],
        "correct": 2,
        "why": "Add twelve."
      },
      {
        "q": "Midnight in 24-hour time?",
        "a": [
          "00:00",
          "12:00",
          "24:30"
        ],
        "correct": 0,
        "why": "Start of a new day."
      },
      {
        "q": "Half past five in the afternoon?",
        "a": [
          "17:15",
          "17:30",
          "05:30"
        ],
        "correct": 1,
        "why": "Half past = 30 minutes after."
      },
      {
        "q": "Minute hand points to 9. Minutes past?",
        "a": [
          "9",
          "30",
          "45"
        ],
        "correct": 2,
        "why": "9 × 5."
      },
      {
        "q": "12:20 pm in 24-hour time?",
        "a": [
          "12:20",
          "00:20",
          "22:20"
        ],
        "correct": 0,
        "why": "Midday stays 12."
      },
      {
        "q": "Quarter to nine in the morning?",
        "a": [
          "09:45",
          "08:45",
          "09:15"
        ],
        "correct": 1,
        "why": "15 minutes before nine."
      },
      {
        "q": "14:05 in 12-hour time?",
        "a": [
          "4:05 pm",
          "2:05 am",
          "2:05 pm"
        ],
        "correct": 2,
        "why": "14 − 12."
      },
      {
        "q": "10:50 pm in 24-hour time?",
        "a": [
          "22:50",
          "10:50",
          "20:50"
        ],
        "correct": 0,
        "why": "10 + 12."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2"
  },
  {
    "id": "t1atable",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Timetables and elapsed time",
    "goal": "Read timetables and calculate time differences.",
    "lesson": "Find start and finish times. Count to a convenient hour, then to the finish.",
    "example": "A bus leaves 09:45 and arrives 10:20. Journey = 15 + 20 = 35 minutes.",
    "challenge": "A train leaves 13:40 and arrives 15:05. Draw a timeline.",
    "model": "20 + 60 + 5 = 85 minutes (1 h 25 min).",
    "extension": "Make a three-stop timetable and calculate each interval and total.",
    "extensionModel": "09:10, 09:35, 10:05: 25 and 30 minutes; total 55.",
    "qs": [
      {
        "q": "08:10 to 08:45?",
        "a": [
          "35 min",
          "25 min",
          "45 min"
        ],
        "correct": 0,
        "why": "45 − 10."
      },
      {
        "q": "10:50 to 11:15?",
        "a": [
          "15 min",
          "25 min",
          "65 min"
        ],
        "correct": 1,
        "why": "10 + 15."
      },
      {
        "q": "Bus leaves 09:25, journey 40 min. Arrival?",
        "a": [
          "09:65",
          "10:15",
          "10:05"
        ],
        "correct": 2,
        "why": "35 to ten, then five."
      },
      {
        "q": "13:00 to 14:30?",
        "a": [
          "90 min",
          "130 min",
          "30 min"
        ],
        "correct": 0,
        "why": "60 + 30."
      },
      {
        "q": "A leaves 08:00, B 08:20, C 08:40. First after 08:15?",
        "a": [
          "Bus C",
          "Bus B",
          "Bus A"
        ],
        "correct": 1,
        "why": "08:20 is earliest after 08:15."
      },
      {
        "q": "Film starts 18:15, lasts 1 h 20 min. Finish?",
        "a": [
          "19:20",
          "20:35",
          "19:35"
        ],
        "correct": 2,
        "why": "Add one hour twenty."
      },
      {
        "q": "Arrival 12:10, travel 25 min. Departure?",
        "a": [
          "11:45",
          "12:35",
          "11:35"
        ],
        "correct": 0,
        "why": "Count back 25."
      },
      {
        "q": "23:50 to 00:10 next day?",
        "a": [
          "1 h",
          "20 min",
          "40 min"
        ],
        "correct": 1,
        "why": "Ten on either side of midnight."
      },
      {
        "q": "Stops 09:05, 09:25, 09:50. Second interval?",
        "a": [
          "20 min",
          "45 min",
          "25 min"
        ],
        "correct": 2,
        "why": "09:50 − 09:25."
      },
      {
        "q": "14:45 to 15:30?",
        "a": [
          "45 min",
          "85 min",
          "35 min"
        ],
        "correct": 0,
        "why": "15 + 30."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2"
  },
  {
    "id": "t1amissing",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Missing numbers and operation signs",
    "goal": "Represent unknown numbers and operations with symbols.",
    "lesson": "A box can stand for a number or operation. Use inverse operations to solve and substitute to check.",
    "example": "□ + 28 = 71; □ = 71 − 28 = 43.",
    "challenge": "Solve 96 − □ = 37 and check.",
    "model": "96 − 37 = 59; 96 − 59 = 37.",
    "extension": "Invent one missing-number addition and one missing-operation calculation.",
    "extensionModel": "43 + □ = 75 (32); 54 □ 18 = 36 (−).",
    "qs": [
      {
        "q": "□ + 18 = 53",
        "a": [
          "35",
          "71",
          "45"
        ],
        "correct": 0,
        "why": "53 − 18."
      },
      {
        "q": "72 − □ = 49",
        "a": [
          "33",
          "23",
          "121"
        ],
        "correct": 1,
        "why": "72 − 49."
      },
      {
        "q": "□ − 26 = 34",
        "a": [
          "8",
          "50",
          "60"
        ],
        "correct": 2,
        "why": "34 + 26."
      },
      {
        "q": "48 □ 17 = 65",
        "a": [
          "+",
          "−",
          "×"
        ],
        "correct": 0,
        "why": "48 + 17."
      },
      {
        "q": "86 □ 28 = 58",
        "a": [
          "÷",
          "−",
          "+"
        ],
        "correct": 1,
        "why": "86 − 28."
      },
      {
        "q": "125 + □ = 200",
        "a": [
          "325",
          "85",
          "75"
        ],
        "correct": 2,
        "why": "200 − 125."
      },
      {
        "q": "□ − 95 = 105",
        "a": [
          "200",
          "10",
          "190"
        ],
        "correct": 0,
        "why": "105 + 95."
      },
      {
        "q": "500 − □ = 275",
        "a": [
          "235",
          "225",
          "775"
        ],
        "correct": 1,
        "why": "500 − 275."
      },
      {
        "q": "Which checks 68 + 24 = 92?",
        "a": [
          "92 + 24 = 68",
          "68 − 24 = 92",
          "92 − 24 = 68"
        ],
        "correct": 2,
        "why": "Subtraction reverses addition."
      },
      {
        "q": "□ + 46 = 100",
        "a": [
          "54",
          "64",
          "146"
        ],
        "correct": 0,
        "why": "100 − 46."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3"
  },
  {
    "id": "t1aregroup",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Adding and subtracting with regrouping",
    "goal": "Compose, partition and regroup whole numbers.",
    "lesson": "Align digits by place value. Exchange groups of ten when adding or regrouping when subtracting.",
    "example": "3,486 + 2,758 = 6,244; 5,002 − 786 = 4,216.",
    "challenge": "Calculate 7,003 − 2,468. Explain the exchanges.",
    "model": "4,535; check 4,535 + 2,468 = 7,003.",
    "extension": "A library has 3,876 books, receives 1,659 and lends 487. How many remain?",
    "extensionModel": "3,876 + 1,659 − 487 = 5,048.",
    "qs": [
      {
        "q": "348 + 276",
        "a": [
          "624",
          "514",
          "614"
        ],
        "correct": 0,
        "why": "Add with regrouping."
      },
      {
        "q": "704 − 286",
        "a": [
          "522",
          "418",
          "428"
        ],
        "correct": 1,
        "why": "Regroup across zero."
      },
      {
        "q": "2,568 + 1,794",
        "a": [
          "4,252",
          "3,352",
          "4,362"
        ],
        "correct": 2,
        "why": "Regroup each column."
      },
      {
        "q": "6,000 − 1,857",
        "a": [
          "4,143",
          "4,153",
          "5,143"
        ],
        "correct": 0,
        "why": "Exchange across zeros."
      },
      {
        "q": "487 + 389",
        "a": [
          "866",
          "876",
          "766"
        ],
        "correct": 1,
        "why": "Add the columns."
      },
      {
        "q": "923 − 478",
        "a": [
          "455",
          "555",
          "445"
        ],
        "correct": 2,
        "why": "Subtract with regrouping."
      },
      {
        "q": "3,409 + 2,608",
        "a": [
          "6,017",
          "5,917",
          "6,107"
        ],
        "correct": 0,
        "why": "Add each place value."
      },
      {
        "q": "8,001 − 3,756",
        "a": [
          "5,245",
          "4,245",
          "4,255"
        ],
        "correct": 1,
        "why": "Regroup from thousands."
      },
      {
        "q": "2,345 + 6,789",
        "a": [
          "9,024",
          "8,134",
          "9,134"
        ],
        "correct": 2,
        "why": "Add all columns."
      },
      {
        "q": "10,000 − 4,368",
        "a": [
          "5,632",
          "6,632",
          "5,642"
        ],
        "correct": 0,
        "why": "Check by addition."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3"
  },
  {
    "id": "t1aestimate",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Estimating and choosing a method",
    "goal": "Estimate before calculating and choose an efficient mental or written method.",
    "lesson": "Round numbers to estimate. Use compensation when numbers are near a multiple of ten, hundred or thousand.",
    "example": "398 + 246 ≈ 400 + 250 = 650. Exact: 400 + 246 − 2 = 644.",
    "challenge": "Estimate and calculate 6,102 − 2,987. Explain your strategy.",
    "model": "About 3,100; exact 6,102 − 3,000 + 13 = 3,115.",
    "extension": "Create a word problem with addition and subtraction. Estimate and solve.",
    "extensionModel": "1,298 + 3,705 − 499 = 4,504; estimate 4,500.",
    "qs": [
      {
        "q": "Estimate 398 + 602 to nearest hundred.",
        "a": [
          "1,000",
          "900",
          "1,100"
        ],
        "correct": 0,
        "why": "400 + 600."
      },
      {
        "q": "Estimate 793 − 198 to nearest hundred.",
        "a": [
          "1,000",
          "600",
          "500"
        ],
        "correct": 1,
        "why": "800 − 200."
      },
      {
        "q": "Efficient way to find 499 + 236?",
        "a": [
          "500 + 236 + 1",
          "499 − 236",
          "500 + 236 − 1"
        ],
        "correct": 2,
        "why": "Compensate for one extra."
      },
      {
        "q": "299 + 67",
        "a": [
          "366",
          "367",
          "356"
        ],
        "correct": 0,
        "why": "300 + 67 − 1."
      },
      {
        "q": "800 − 299",
        "a": [
          "601",
          "501",
          "499"
        ],
        "correct": 1,
        "why": "800 − 300 + 1."
      },
      {
        "q": "Estimate 4,104 + 2,892 to nearest hundred.",
        "a": [
          "6,000",
          "8,000",
          "7,000"
        ],
        "correct": 2,
        "why": "4,100 + 2,900."
      },
      {
        "q": "Sensible exact answer for 1,996 + 3,005?",
        "a": [
          "5,001",
          "4,001",
          "6,001"
        ],
        "correct": 0,
        "why": "Estimate about 5,000."
      },
      {
        "q": "2,500 − 998",
        "a": [
          "1,602",
          "1,502",
          "1,498"
        ],
        "correct": 1,
        "why": "Subtract 1,000, add 2."
      },
      {
        "q": "Estimate 6,045 − 2,980 to nearest thousand.",
        "a": [
          "4,000",
          "9,000",
          "3,000"
        ],
        "correct": 2,
        "why": "6,000 − 3,000."
      },
      {
        "q": "Which checks 2,380 − 845 = 1,535?",
        "a": [
          "1,535 + 845 = 2,380",
          "1,535 − 845 = 2,380",
          "2,380 + 845 = 1,535"
        ],
        "correct": 0,
        "why": "Use addition."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3"
  },
  {
    "id": "t1aparity",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Generalising with odd and even numbers",
    "goal": "Make, test and explain generalisations.",
    "lesson": "Even numbers form pairs. Odd numbers leave one unpaired object. Two odd numbers add to an even number.",
    "example": "7 + 9 = 16; the two unpaired objects make a pair.",
    "challenge": "Test odd + odd, even + even, odd + even with three examples each.",
    "model": "Odd + odd = even; even + even = even; odd + even = odd. Explain with pairs.",
    "extension": "Is odd minus odd always even for non-negative results? Explain.",
    "extensionModel": "Yes. Two odd numbers differ by an even number; e.g. 15 − 7 = 8.",
    "qs": [
      {
        "q": "Which is odd?",
        "a": [
          "371",
          "420",
          "806"
        ],
        "correct": 0,
        "why": "Ones digit 1 is odd."
      },
      {
        "q": "Which is even?",
        "a": [
          "7,115",
          "9,012",
          "5,633"
        ],
        "correct": 1,
        "why": "Ones digit 2 is even."
      },
      {
        "q": "Odd + odd?",
        "a": [
          "Odd",
          "Sometimes odd",
          "Even"
        ],
        "correct": 2,
        "why": "Two leftovers form a pair."
      },
      {
        "q": "Even + odd?",
        "a": [
          "Odd",
          "Even",
          "Always zero"
        ],
        "correct": 0,
        "why": "One leftover remains."
      },
      {
        "q": "Even + even?",
        "a": [
          "Sometimes odd",
          "Even",
          "Odd"
        ],
        "correct": 1,
        "why": "Both are paired."
      },
      {
        "q": "Which sum is odd?",
        "a": [
          "15 + 17",
          "24 + 36",
          "28 + 13"
        ],
        "correct": 2,
        "why": "Even plus odd."
      },
      {
        "q": "Counterexample to all odd numbers being prime?",
        "a": [
          "9",
          "3",
          "5"
        ],
        "correct": 0,
        "why": "9 has factors 1, 3, 9."
      },
      {
        "q": "Odd − odd (non-negative result)?",
        "a": [
          "Always 1",
          "Even",
          "Odd"
        ],
        "correct": 1,
        "why": "Two odd numbers differ by an even number."
      },
      {
        "q": "Odd × even?",
        "a": [
          "Odd",
          "Sometimes odd",
          "Even"
        ],
        "correct": 2,
        "why": "An even factor makes the product even."
      },
      {
        "q": "What strengthens a generalisation?",
        "a": [
          "Explain why it works for all cases",
          "Test only one example",
          "Choose only large numbers"
        ],
        "correct": 0,
        "why": "Examples alone do not prove every case."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3"
  },
  {
    "id": "t1afamily",
    "s": "English",
    "topic": "Term 1A · Our community",
    "title": "Why are all families special?",
    "goal": "Use respectful language, listen and give reasons.",
    "lesson": "Families differ in size, structure and traditions. Use because to give reasons and listen thoughtfully.",
    "example": "Model: My family is special because we help one another. We enjoy cooking together.",
    "challenge": "Write four sentences about an imaginary family and how they care for one another.",
    "model": "The River family shares jobs. They listen to one another. They enjoy stories. They help because they care.",
    "extension": "Write two respectful follow-up questions about your imaginary family.",
    "extensionModel": "What do they enjoy doing together? How do they help one another?",
    "qs": [
      {
        "q": "Which sentence gives a reason?",
        "a": [
          "They help because they care.",
          "They help.",
          "Help them!"
        ],
        "correct": 0,
        "why": "Because gives a reason."
      },
      {
        "q": "Which is respectful?",
        "a": [
          "Your family is wrong.",
          "What do you enjoy doing together?",
          "Why is your family strange?"
        ],
        "correct": 1,
        "why": "Ask kindly."
      },
      {
        "q": "Which means assisting?",
        "a": [
          "Ignoring",
          "Borrowing",
          "Helping"
        ],
        "correct": 2,
        "why": "Helping is giving support."
      },
      {
        "q": "Which shows active listening?",
        "a": [
          "Responding to what was said",
          "Interrupting",
          "Changing the subject immediately"
        ],
        "correct": 0,
        "why": "Listen and respond."
      },
      {
        "q": "Which is punctuated correctly?",
        "a": [
          "We enjoy sharing stories",
          "We enjoy sharing stories.",
          "we enjoy sharing stories."
        ],
        "correct": 1,
        "why": "Capital and full stop."
      },
      {
        "q": "Which is a shared activity?",
        "a": [
          "Closing a door alone",
          "Forgetting a name",
          "Cooking together"
        ],
        "correct": 2,
        "why": "Together means with others."
      },
      {
        "q": "We share jobs because…",
        "a": [
          "it helps everyone.",
          "on Monday.",
          "a pencil."
        ],
        "correct": 0,
        "why": "Complete the reason."
      },
      {
        "q": "Which invites detail?",
        "a": [
          "Is it there?",
          "How do they help each other?",
          "Is it blue?"
        ],
        "correct": 1,
        "why": "How asks for explanation."
      },
      {
        "q": "Which uses kind language?",
        "a": [
          "All families must be alike.",
          "Only one family is special.",
          "Every family is different."
        ],
        "correct": 2,
        "why": "Respect differences."
      },
      {
        "q": "Which joins ideas?",
        "a": [
          "and",
          "table",
          "window"
        ],
        "correct": 0,
        "why": "And is a conjunction."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1ae1"
  },
  {
    "id": "t1asport",
    "s": "English",
    "topic": "Term 1A · Our community",
    "title": "An inspirational sports player",
    "goal": "Read a profile and use verb patterns to express likes.",
    "lesson": "Use enjoy + verb-ing, like + verb-ing or to-infinitive, want + to-infinitive.",
    "example": "Original profile: Ari enjoys running. At first, Ari found races difficult. Ari practised regularly, encouraged teammates and improved. Ari wants to coach younger athletes.",
    "challenge": "Write four sentences about a fictional inspirational athlete.",
    "model": "Nia enjoys swimming. She practises daily. She encourages beginners. She wants to teach younger swimmers.",
    "extension": "Write three sentences using enjoy, like and want; explain an inspiring quality.",
    "extensionModel": "I enjoy cycling. I like to practise. I want to improve. Perseverance means keeping going.",
    "qs": [
      {
        "q": "Ari enjoys __.",
        "a": [
          "running",
          "to running",
          "run"
        ],
        "correct": 0,
        "why": "Enjoy + -ing."
      },
      {
        "q": "Ari wants __ younger athletes.",
        "a": [
          "coach to",
          "to coach",
          "coaching to"
        ],
        "correct": 1,
        "why": "Want + to-infinitive."
      },
      {
        "q": "What did Ari find difficult?",
        "a": [
          "Cooking",
          "Reading",
          "Races"
        ],
        "correct": 2,
        "why": "The profile says races."
      },
      {
        "q": "What did Ari do regularly?",
        "a": [
          "Practised",
          "Quit",
          "Slept during races"
        ],
        "correct": 0,
        "why": "The profile says practised."
      },
      {
        "q": "Which quality does continuing show?",
        "a": [
          "Dishonesty",
          "Perseverance",
          "Carelessness"
        ],
        "correct": 1,
        "why": "Keep going."
      },
      {
        "q": "Which is grammatical?",
        "a": [
          "She likes play football.",
          "She likes to playing football.",
          "She likes playing football."
        ],
        "correct": 2,
        "why": "Like can take -ing."
      },
      {
        "q": "Which pattern is correct?",
        "a": [
          "I want to swim.",
          "I want swimming to.",
          "I want swim to."
        ],
        "correct": 0,
        "why": "Want + to-infinitive."
      },
      {
        "q": "What suggests Ari is kind?",
        "a": [
          "Ari ran quickly.",
          "Ari encouraged teammates.",
          "Ari found races difficult."
        ],
        "correct": 1,
        "why": "Encouragement supports others."
      },
      {
        "q": "Which asks for evidence?",
        "a": [
          "Is sport a word?",
          "What is your favourite colour?",
          "Which words show Ari helped others?"
        ],
        "correct": 2,
        "why": "Evidence comes from the text."
      },
      {
        "q": "Best summary?",
        "a": [
          "Ari practises and inspires others.",
          "Ari never tries.",
          "Ari dislikes every sport."
        ],
        "correct": 0,
        "why": "It captures the main ideas."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1ae1"
  },
  {
    "id": "t1ainterview",
    "s": "English",
    "topic": "Term 1A · Our community",
    "title": "Our school community: interviews",
    "goal": "Plan questions and record accurate answers.",
    "lesson": "Open questions beginning how, why or what invite detail. Listen, ask follow-ups and make concise notes.",
    "example": "Question: What do you do to help the school? Imaginary caretaker: I check classrooms are safe. Notes: checks rooms; keeps school safe.",
    "challenge": "Write five open questions for an imaginary school helper.",
    "model": "What is your role? How do you help? What do you enjoy? Why is safety important? How can pupils help?",
    "extension": "Use notes: library helper, sorts books, helps readers, enjoys stories. Write a short summary.",
    "extensionModel": "The library helper sorts books, helps pupils find books and enjoys stories.",
    "qs": [
      {
        "q": "Which is open?",
        "a": [
          "How do you help pupils?",
          "Are you here?",
          "Is this yours?"
        ],
        "correct": 0,
        "why": "How invites detail."
      },
      {
        "q": "Which needs a question mark?",
        "a": [
          "The library is open",
          "What is your job",
          "I help pupils"
        ],
        "correct": 1,
        "why": "It asks for information."
      },
      {
        "q": "Which greeting is polite?",
        "a": [
          "Tell me now!",
          "Move!",
          "Good morning. May I ask a question?"
        ],
        "correct": 2,
        "why": "Ask permission."
      },
      {
        "q": "Which is a follow-up?",
        "a": [
          "Can you tell me more?",
          "Never mind.",
          "Stop talking."
        ],
        "correct": 0,
        "why": "Invites more detail."
      },
      {
        "q": "Which is a concise note?",
        "a": [
          "unrelated colours",
          "checks rooms; keeps school safe",
          "a long repeated sentence"
        ],
        "correct": 1,
        "why": "Capture key points."
      },
      {
        "q": "What should you do when someone answers?",
        "a": [
          "Interrupt",
          "Guess the answer",
          "Listen carefully"
        ],
        "correct": 2,
        "why": "Listen for accuracy."
      },
      {
        "q": "Which is correct?",
        "a": [
          "Where do you work?",
          "where do you work.",
          "Where do you work."
        ],
        "correct": 0,
        "why": "Capital and question mark."
      },
      {
        "q": "Which means someone who assists?",
        "a": [
          "Window",
          "Helper",
          "Mountain"
        ],
        "correct": 1,
        "why": "A helper assists."
      },
      {
        "q": "Summary of “I sort books and help readers”?",
        "a": [
          "The helper repairs buses.",
          "The helper dislikes books.",
          "The helper sorts books and supports readers."
        ],
        "correct": 2,
        "why": "Preserve meaning."
      },
      {
        "q": "Which is a respectful ending?",
        "a": [
          "Thank you for your time.",
          "Give me more now.",
          "Go away."
        ],
        "correct": 0,
        "why": "Thank the interviewee."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1ae1"
  },
  {
    "id": "t1aleaflet",
    "s": "English",
    "topic": "Term 1A · Our community",
    "title": "Organise a community event: leaflets",
    "goal": "Write a leaflet with clear information and an invitation.",
    "lesson": "A leaflet needs a heading and key details: what, where, when, why and how to join.",
    "example": "BOOK SWAP! Friday, 3 pm, school library. Bring one book in good condition. Help books find new homes. Everyone is welcome.",
    "challenge": "Plan an imaginary school garden day leaflet.",
    "model": "GARDEN DAY! Saturday, 9 am, school garden. Bring water and gloves. Help plant flowers.",
    "extension": "Write a finished leaflet with a heading, two subheadings and an invitation.",
    "extensionModel": "Check all details, clear sections, punctuation and a friendly call to action.",
    "qs": [
      {
        "q": "What is advertised?",
        "a": [
          "A book swap",
          "A football match",
          "A cooking class"
        ],
        "correct": 0,
        "why": "Read the heading."
      },
      {
        "q": "Where?",
        "a": [
          "Town hall",
          "School library",
          "Sports field"
        ],
        "correct": 1,
        "why": "The location is stated."
      },
      {
        "q": "When?",
        "a": [
          "Saturday at 9 am",
          "Monday at 12 pm",
          "Friday at 3 pm"
        ],
        "correct": 2,
        "why": "Read the model."
      },
      {
        "q": "What should visitors bring?",
        "a": [
          "One book in good condition",
          "A football",
          "A bicycle"
        ],
        "correct": 0,
        "why": "The instruction is stated."
      },
      {
        "q": "Which heading is clear?",
        "a": [
          "Maybe later",
          "BOOK SWAP!",
          "Some things"
        ],
        "correct": 1,
        "why": "Names the event."
      },
      {
        "q": "Which is an invitation?",
        "a": [
          "The floor is brown.",
          "The clock is round.",
          "Everyone is welcome."
        ],
        "correct": 2,
        "why": "Encourages participation."
      },
      {
        "q": "Which tells where?",
        "a": [
          "At the school library",
          "At 3 pm",
          "Bring a book"
        ],
        "correct": 0,
        "why": "Where is location."
      },
      {
        "q": "Which tells why?",
        "a": [
          "3 pm",
          "Help books find new homes.",
          "Friday"
        ],
        "correct": 1,
        "why": "Explains the purpose."
      },
      {
        "q": "Which layout helps readers?",
        "a": [
          "One huge paragraph",
          "Random words",
          "Short sections with headings"
        ],
        "correct": 2,
        "why": "Sections organise details."
      },
      {
        "q": "Best final check?",
        "a": [
          "Check date, time, place and spelling.",
          "Remove the event name.",
          "Hide the location."
        ],
        "correct": 0,
        "why": "Accurate details help visitors."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1ae1"
  },
  {
    "id": "t1astory",
    "s": "English",
    "topic": "Term 1A · Our community",
    "title": "Stories about special people",
    "goal": "Read an original companion story and infer feelings using evidence.",
    "lesson": "The supplied unit names The Treasure; this is a different, original story exploring kindness. Use actions and words as clues.",
    "example": "Lina found an old tin beside the school garden. Inside was a note: For someone who needs a friend. She put a paper flower inside and left it on a bench. Later, a lonely pupil smiled when he opened the tin. Lina realised kindness can be a treasure.",
    "challenge": "Explain what the tin symbolises using a detail.",
    "model": "Kindness or friendship; the note is for someone needing a friend, and the pupil smiles.",
    "extension": "Write a new ending passing kindness to someone else.",
    "extensionModel": "Example: the pupil adds a cheerful drawing for the next visitor.",
    "qs": [
      {
        "q": "Where did Lina find the tin?",
        "a": [
          "Beside the school garden",
          "In the library",
          "At the beach"
        ],
        "correct": 0,
        "why": "First sentence."
      },
      {
        "q": "What was inside initially?",
        "a": [
          "A key",
          "A note",
          "Gold coins"
        ],
        "correct": 1,
        "why": "The note was inside."
      },
      {
        "q": "What did Lina add?",
        "a": [
          "A shell",
          "A football",
          "A paper flower"
        ],
        "correct": 2,
        "why": "Read the story."
      },
      {
        "q": "Where did she leave it?",
        "a": [
          "On a bench",
          "Under a bed",
          "Inside a locker"
        ],
        "correct": 0,
        "why": "She left it on a bench."
      },
      {
        "q": "How might the pupil feel?",
        "a": [
          "Bored",
          "Cheered up",
          "Angry"
        ],
        "correct": 1,
        "why": "His smile is a clue."
      },
      {
        "q": "Which clue supports that inference?",
        "a": [
          "The tin was old.",
          "The garden was nearby.",
          "The pupil smiled."
        ],
        "correct": 2,
        "why": "Smiling suggests happiness."
      },
      {
        "q": "What is the theme?",
        "a": [
          "Kindness and friendship",
          "Winning a race",
          "Finding expensive jewellery"
        ],
        "correct": 0,
        "why": "Kindness is the treasure."
      },
      {
        "q": "What means lonely?",
        "a": [
          "Feeling noisy",
          "Feeling alone",
          "Feeling hungry"
        ],
        "correct": 1,
        "why": "Lonely means lacking companionship."
      },
      {
        "q": "Why add a flower?",
        "a": [
          "To make the tin heavier",
          "To hide the garden",
          "To cheer someone up"
        ],
        "correct": 2,
        "why": "The note suggests helping."
      },
      {
        "q": "Which uses evidence?",
        "a": [
          "He felt happier because he smiled.",
          "He was a famous singer.",
          "He was angry because I say so."
        ],
        "correct": 0,
        "why": "Use a clue."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1ae1"
  },
  {
    "id": "t1aproject",
    "s": "English",
    "topic": "Term 1A · Our community",
    "title": "Community project challenge",
    "goal": "Plan and write about a school helper or inspirational person.",
    "lesson": "Use a clear introduction, relevant details and conclusion. Explain how actions help others. Use fictional examples online.",
    "example": "The school gardener prepares the garden before lessons. They water plants and check paths. Their work helps pupils learn outdoors safely.",
    "challenge": "Plan a day in the life of an imaginary school helper under three time headings.",
    "model": "Morning: prepare rooms; midday: help with supplies; afternoon: tidy and check equipment.",
    "extension": "Write two paragraphs about a fictional inspirational community member.",
    "extensionModel": "Introduce the person, describe two actions, explain the impact and finish with a thoughtful conclusion.",
    "qs": [
      {
        "q": "Which is a topic sentence?",
        "a": [
          "Our school gardener helps everyone learn outdoors.",
          "And then.",
          "Very green."
        ],
        "correct": 0,
        "why": "Introduces the idea."
      },
      {
        "q": "Which detail supports the topic?",
        "a": [
          "The ocean is salty.",
          "They water plants and check paths.",
          "A spaceship flies."
        ],
        "correct": 1,
        "why": "Relevant action."
      },
      {
        "q": "Which is chronological?",
        "a": [
          "Afternoon, morning, midday",
          "Midday, afternoon, morning",
          "Morning, midday, afternoon"
        ],
        "correct": 2,
        "why": "Time order."
      },
      {
        "q": "Which explains impact?",
        "a": [
          "Their work keeps pupils safe.",
          "They wear shoes.",
          "They have a name."
        ],
        "correct": 0,
        "why": "Shows why it matters."
      },
      {
        "q": "Which joins a reason?",
        "a": [
          "chair",
          "because",
          "under"
        ],
        "correct": 1,
        "why": "Because explains."
      },
      {
        "q": "Which makes a paragraph coherent?",
        "a": [
          "Random facts",
          "No punctuation",
          "Related sentences about one idea"
        ],
        "correct": 2,
        "why": "Keep one focus."
      },
      {
        "q": "Which is a closing sentence?",
        "a": [
          "Their work makes our school better.",
          "What is a pen?",
          "Morning, noon, night."
        ],
        "correct": 0,
        "why": "Sums up."
      },
      {
        "q": "Which is good editing?",
        "a": [
          "Add random commas.",
          "Check meaning, capitals and full stops.",
          "Delete all verbs."
        ],
        "correct": 1,
        "why": "Improve clarity."
      },
      {
        "q": "Which is a specific action?",
        "a": [
          "They do stuff.",
          "They are things.",
          "They prepare materials before class."
        ],
        "correct": 2,
        "why": "Give a concrete detail."
      },
      {
        "q": "Best project title?",
        "a": [
          "A day in the life of a school helper",
          "A trip to Mars",
          "How to divide by ten"
        ],
        "correct": 0,
        "why": "Matches the topic."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1ae1"
  },
  {
    "id": "t1apurpose",
    "s": "English",
    "topic": "Term 1A · Persuasive writing",
    "title": "Persuasion: audience, purpose and viewpoint",
    "goal": "Identify persuasive purpose and support a viewpoint with reasons.",
    "lesson": "Persuasive writing tries to convince a particular audience. State your viewpoint and support it with relevant reasons and examples.",
    "example": "Dear Headteacher, I believe our school should create a reading corner because it would give pupils a quiet place to read.",
    "challenge": "Choose a fictional school improvement and give three reasons.",
    "model": "A games area could encourage exercise, offer inclusive activities and help teamwork.",
    "extension": "Write an opening paragraph asking for an improvement. Identify audience and purpose.",
    "extensionModel": "Dear Headteacher, I would like a reading club so pupils can discover books and enjoy a calm break.",
    "qs": [
      {
        "q": "Purpose of persuasion?",
        "a": [
          "Convince an audience",
          "List random words",
          "Hide a viewpoint"
        ],
        "correct": 0,
        "why": "Influence a decision."
      },
      {
        "q": "Who is the model audience?",
        "a": [
          "Shop customer",
          "Headteacher",
          "Train driver"
        ],
        "correct": 1,
        "why": "The greeting identifies the audience."
      },
      {
        "q": "Which is a viewpoint?",
        "a": [
          "The school has doors.",
          "There are letters in the alphabet.",
          "School should create a reading corner."
        ],
        "correct": 2,
        "why": "States a belief."
      },
      {
        "q": "Which is relevant support?",
        "a": [
          "It would offer a quiet reading space.",
          "The moon is round.",
          "My pencil is blue."
        ],
        "correct": 0,
        "why": "Supports the request."
      },
      {
        "q": "Which is an opinion?",
        "a": [
          "A minute has 60 seconds.",
          "I think reading corners are helpful.",
          "There are seven days in a week."
        ],
        "correct": 1,
        "why": "I think signals judgement."
      },
      {
        "q": "Which is respectful?",
        "a": [
          "You must agree or else.",
          "Your ideas are terrible.",
          "Please consider this suggestion."
        ],
        "correct": 2,
        "why": "Respect the reader."
      },
      {
        "q": "Which could be evidence?",
        "a": [
          "A genuine tally of interested pupils",
          "A made-up statistic",
          "An unrelated drawing"
        ],
        "correct": 0,
        "why": "Evidence should be real."
      },
      {
        "q": "Which is a clear request?",
        "a": [
          "Books exist.",
          "Please introduce a reading club.",
          "Something could happen."
        ],
        "correct": 1,
        "why": "Names the action."
      },
      {
        "q": "Which introduces a reason?",
        "a": [
          "behind",
          "yesterday",
          "because"
        ],
        "correct": 2,
        "why": "Links claim and reason."
      },
      {
        "q": "Which is a suitable opening?",
        "a": [
          "Dear Headteacher, I am writing to suggest…",
          "Hey, listen now!",
          "Once upon a planet…"
        ],
        "correct": 0,
        "why": "Formal and polite."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1aep"
  },
  {
    "id": "t1adevices",
    "s": "English",
    "topic": "Term 1A · Persuasive writing",
    "title": "Persuasive techniques and developed reasons",
    "goal": "Use rhetorical questions, modal verbs and supporting examples.",
    "lesson": "Rhetorical questions invite thought. Modal verbs express possibility or obligation. Develop reasons with explanations and examples.",
    "example": "Wouldn't it be wonderful if everyone had a place to play? A games area could help pupils stay active. For example, they could practise catching and throwing.",
    "challenge": "Improve: We should have more books. Books are good.",
    "model": "More books could offer interesting choices. Animal stories, for example, may encourage reluctant readers.",
    "extension": "Write a paragraph using a rhetorical question, modal verb and developed reason.",
    "extensionModel": "Wouldn't a calm space at break be great? A reading corner could help pupils relax because they could enjoy a quiet activity.",
    "qs": [
      {
        "q": "Which is rhetorical?",
        "a": [
          "Wouldn’t a cleaner playground be wonderful?",
          "What is the exact time?",
          "What is 6 + 4?"
        ],
        "correct": 0,
        "why": "Invites reflection."
      },
      {
        "q": "Which is a modal verb?",
        "a": [
          "bright",
          "could",
          "table"
        ],
        "correct": 1,
        "why": "Could expresses possibility."
      },
      {
        "q": "Which develops a reason?",
        "a": [
          "It is good. It is good.",
          "I like it because I like it.",
          "It encourages teamwork because pupils cooperate."
        ],
        "correct": 2,
        "why": "Explain how."
      },
      {
        "q": "Which uses emotive language?",
        "a": [
          "A welcoming space for lonely pupils",
          "A space with four walls",
          "A square of paper"
        ],
        "correct": 0,
        "why": "Appeals to feelings."
      },
      {
        "q": "Which adds another point?",
        "a": [
          "Under",
          "Furthermore",
          "Yesterday"
        ],
        "correct": 1,
        "why": "Adds an argument."
      },
      {
        "q": "Which introduces an example?",
        "a": [
          "Before lunch",
          "In the drawer",
          "For example"
        ],
        "correct": 2,
        "why": "Signals evidence or illustration."
      },
      {
        "q": "Which avoids exaggeration?",
        "a": [
          "It could help more pupils participate.",
          "It will make every child happy forever.",
          "Nobody will ever disagree."
        ],
        "correct": 0,
        "why": "Avoid impossible guarantees."
      },
      {
        "q": "Strongest reason for shade?",
        "a": [
          "I own a pencil.",
          "Shade gives pupils a cooler place to rest.",
          "The fence is painted."
        ],
        "correct": 1,
        "why": "Relevant benefit."
      },
      {
        "q": "Which acknowledges a concern?",
        "a": [
          "Everyone else is foolish.",
          "There is no other opinion.",
          "Some may worry about cost; we could reuse materials."
        ],
        "correct": 2,
        "why": "Responds respectfully."
      },
      {
        "q": "Which asks for action?",
        "a": [
          "Please consider starting the club.",
          "The sky is blue.",
          "I ate breakfast."
        ],
        "correct": 0,
        "why": "Clear request."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1aep"
  },
  {
    "id": "t1aletter",
    "s": "English",
    "topic": "Term 1A · Persuasive writing",
    "title": "Write and edit a persuasive letter",
    "goal": "Plan, draft, revise and publish a structured letter.",
    "lesson": "Use a greeting, opening request, paragraphs developing reasons and a respectful closing. Check punctuation, tone and evidence.",
    "example": "Outline: Dear Headteacher; request a school garden; reason 1—learn about plants; reason 2—care for shared spaces; address upkeep; thank the reader.",
    "challenge": "Plan a letter requesting an imaginary school club. Include two reasons and examples.",
    "model": "Chess club: develop planning through games; include beginners through simple activities. End with a polite request.",
    "extension": "Write a four-paragraph letter. Reread and improve a sentence.",
    "extensionModel": "Check greeting, opening request, two developed reasons, paragraphing, polite ending and sign-off.",
    "qs": [
      {
        "q": "Which greeting suits a formal request?",
        "a": [
          "Dear Headteacher,",
          "Hey you!",
          "Once upon a time,"
        ],
        "correct": 0,
        "why": "Respectful greeting."
      },
      {
        "q": "What belongs in the opening?",
        "a": [
          "Only the sign-off",
          "Request and viewpoint",
          "A random recipe"
        ],
        "correct": 1,
        "why": "Purpose comes early."
      },
      {
        "q": "What belongs in each main paragraph?",
        "a": [
          "Unrelated facts",
          "Just a heading",
          "One developed reason"
        ],
        "correct": 2,
        "why": "Organise by reason."
      },
      {
        "q": "Which is a suitable ending?",
        "a": [
          "Thank you for considering this suggestion.",
          "I forgot what I wanted.",
          "Do it immediately!"
        ],
        "correct": 0,
        "why": "Polite closing."
      },
      {
        "q": "Which sign-off is suitable?",
        "a": [
          "Good riddance",
          "Yours faithfully,",
          "The end of the fairy tale"
        ],
        "correct": 1,
        "why": "Formal letter to an unnamed recipient."
      },
      {
        "q": "Which edit improves precision?",
        "a": [
          "Remove all verbs.",
          "Repeat good five times.",
          "Replace stuff with sports equipment."
        ],
        "correct": 2,
        "why": "Specific vocabulary."
      },
      {
        "q": "Which is correct?",
        "a": [
          "We could start a club because pupils enjoy reading.",
          "we could start a club because pupils enjoy reading",
          "We could start a club because. pupils enjoy reading."
        ],
        "correct": 0,
        "why": "Correct sentence boundaries."
      },
      {
        "q": "Which evidence is appropriate?",
        "a": [
          "An unrelated number",
          "A real pupil survey",
          "A fabricated result"
        ],
        "correct": 1,
        "why": "Truthful and relevant."
      },
      {
        "q": "Which order is best?",
        "a": [
          "Sign-off, reasons, greeting",
          "Random reasons, no request",
          "Request, reasons, closing request"
        ],
        "correct": 2,
        "why": "Logical structure."
      },
      {
        "q": "What should you check before publishing?",
        "a": [
          "Purpose, reasons, tone and accuracy",
          "Only font colour",
          "Only word count"
        ],
        "correct": 0,
        "why": "Review meaning and presentation."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1aep"
  },
  {
    "id": "t1anumberline",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Number lines and scale",
    "goal": "Read labelled and unlabelled intervals on a number line.",
    "lesson": "Equal physical gaps represent equal numerical steps. Count intervals, not ticks. Find a scale by dividing a known difference by the number of gaps.",
    "example": "Four equal intervals from −10 to 10 each represent 5: −10, −5, 0, 5, 10.",
    "qs": [
      {
        "q": "Five intervals from 0 to 50: step?",
        "a": [
          "10",
          "5",
          "50"
        ],
        "correct": 0,
        "why": "50 ÷ 5."
      },
      {
        "q": "Three intervals from −6 to 6: step?",
        "a": [
          "6",
          "4",
          "3"
        ],
        "correct": 1,
        "why": "12 ÷ 3."
      },
      {
        "q": "Ticks −12, −8, __, 0: missing?",
        "a": [
          "4",
          "−6",
          "−4"
        ],
        "correct": 2,
        "why": "Step 4."
      },
      {
        "q": "Two equal intervals between 200 and 260: middle?",
        "a": [
          "230",
          "220",
          "240"
        ],
        "correct": 0,
        "why": "Half of 60 is 30."
      },
      {
        "q": "Ticks 0, 25, 50, __, 100: missing?",
        "a": [
          "80",
          "75",
          "60"
        ],
        "correct": 1,
        "why": "Step 25."
      },
      {
        "q": "Four intervals from −20 to 0: step?",
        "a": [
          "4",
          "10",
          "5"
        ],
        "correct": 2,
        "why": "20 ÷ 4."
      },
      {
        "q": "Six intervals from 0 to 300: step?",
        "a": [
          "50",
          "60",
          "30"
        ],
        "correct": 0,
        "why": "300 ÷ 6."
      },
      {
        "q": "On a line with step 3, two steps left of 2?",
        "a": [
          "8",
          "−4",
          "−1"
        ],
        "correct": 1,
        "why": "2 − 6."
      },
      {
        "q": "Five ticks make how many gaps?",
        "a": [
          "5",
          "6",
          "4"
        ],
        "correct": 2,
        "why": "Count spaces."
      },
      {
        "q": "Which is closer to 0?",
        "a": [
          "−4",
          "−9",
          "8"
        ],
        "correct": 0,
        "why": "Distance is 4."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1",
    "challenge": "Draw a number line from −15 to 15 with six equal intervals. Label every tick and explain the scale.",
    "model": "Step 5; −15, −10, −5, 0, 5, 10, 15.",
    "extension": "Draw a scale from 120,000 to 180,000 with four equal intervals. Explain where 142,500 belongs.",
    "extensionModel": "Step 15,000; ticks 120,000, 135,000, 150,000, 165,000, 180,000. 142,500 is halfway between 135,000 and 150,000."
  },
  {
    "id": "t1apatternreason",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Predicting and explaining growing patterns",
    "goal": "Connect spatial patterns to changing numerical differences.",
    "lesson": "Record each figure's size in a table. Compare the increase; a growing pattern may add a different number at every step.",
    "example": "A row of adjoining squares made from sticks uses 4, 7, 10, 13 sticks: add 3 because each new square shares one side.",
    "qs": [
      {
        "q": "Stick squares: 4, 7, 10, __",
        "a": [
          "13",
          "14",
          "16"
        ],
        "correct": 0,
        "why": "Add three."
      },
      {
        "q": "A staircase has 1, 3, 6, 10 dots. Next?",
        "a": [
          "20",
          "15",
          "14"
        ],
        "correct": 1,
        "why": "Add five."
      },
      {
        "q": "Differences in 2, 5, 10, 17?",
        "a": [
          "2, 5, 10",
          "3, 3, 3",
          "3, 5, 7"
        ],
        "correct": 2,
        "why": "Subtract neighbours."
      },
      {
        "q": "Which pattern grows by a fixed amount?",
        "a": [
          "6, 10, 14, 18",
          "1, 3, 6, 10",
          "2, 4, 8, 16"
        ],
        "correct": 0,
        "why": "Add four."
      },
      {
        "q": "Triangular dots: 1, 3, 6, 10. Sixth term?",
        "a": [
          "20",
          "21",
          "18"
        ],
        "correct": 1,
        "why": "Add five then six."
      },
      {
        "q": "Four joined stick squares use 13 sticks. Five use?",
        "a": [
          "17",
          "20",
          "16"
        ],
        "correct": 2,
        "why": "Add three."
      },
      {
        "q": "Pattern 2, 6, 12, 20. Next using differences 4,6,8?",
        "a": [
          "30",
          "28",
          "32"
        ],
        "correct": 0,
        "why": "Add ten."
      },
      {
        "q": "Which evidence supports a rule?",
        "a": [
          "It uses big numbers.",
          "It fits every shown step.",
          "It fits only first step."
        ],
        "correct": 1,
        "why": "Check all shown terms."
      },
      {
        "q": "Which table pairs figure 3 with 9 dots for square arrays?",
        "a": [
          "1→1, 2→2, 3→3",
          "1→2, 2→4, 3→6",
          "1→1, 2→4, 3→9"
        ],
        "correct": 2,
        "why": "Square the figure number."
      },
      {
        "q": "Why do joined squares need fewer sticks than separate squares?",
        "a": [
          "They share sides.",
          "They have no corners.",
          "Their sides shrink."
        ],
        "correct": 0,
        "why": "Shared sides are counted once."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1",
    "challenge": "Draw figures 1–4 of a dot staircase. Make a table of totals and increases.",
    "model": "1, 3, 6, 10; increases 2, 3, 4.",
    "extension": "A row of seven joined squares uses 22 sticks. Explain how to find the number for ten joined squares without drawing all ten.",
    "extensionModel": "Add 3 per extra square: 22 + 9 = 31. Alternatively 4 + 9 × 3."
  },
  {
    "id": "t1acompare",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Comparing and ordering large numbers",
    "goal": "Compare whole numbers by the first differing digit.",
    "lesson": "Numbers with more digits are larger (for positive integers without leading zero). With equal digit counts compare from left to right.",
    "example": "562,047 < 562,407 because the hundreds digit is 0 rather than 4.",
    "qs": [
      {
        "q": "Which is larger?",
        "a": [
          "712,056",
          "710,256",
          "702,156"
        ],
        "correct": 0,
        "why": "Compare thousands."
      },
      {
        "q": "Which sign: 408,321 __ 408,312?",
        "a": [
          "=",
          ">",
          "<"
        ],
        "correct": 1,
        "why": "Tens digit 2 exceeds 1."
      },
      {
        "q": "Smallest?",
        "a": [
          "100,001",
          "99,900",
          "90,999"
        ],
        "correct": 2,
        "why": "Fewer digits, then compare."
      },
      {
        "q": "Order ascending: 305, 350, 503",
        "a": [
          "305, 350, 503",
          "503, 350, 305",
          "350, 305, 503"
        ],
        "correct": 0,
        "why": "Compare hundreds then tens."
      },
      {
        "q": "Which is between 650,000 and 651,000?",
        "a": [
          "649,999",
          "650,901",
          "651,001"
        ],
        "correct": 1,
        "why": "Within both limits."
      },
      {
        "q": "Digit in 5□2,000 to exceed 562,000?",
        "a": [
          "5",
          "6",
          "7"
        ],
        "correct": 2,
        "why": "The ten thousands digit must exceed 6."
      },
      {
        "q": "Which is equal to 450,030?",
        "a": [
          "400,000 + 50,000 + 30",
          "400,000 + 5,000 + 30",
          "450,000 + 300"
        ],
        "correct": 0,
        "why": "Partition accurately."
      },
      {
        "q": "Greatest using 2, 0, 5, 9 once?",
        "a": [
          "5,920",
          "9,520",
          "9,502"
        ],
        "correct": 1,
        "why": "Order descending."
      },
      {
        "q": "Smallest using 2, 0, 5, 9 once?",
        "a": [
          "2,095",
          "0,259",
          "2,059"
        ],
        "correct": 2,
        "why": "First digit cannot be zero."
      },
      {
        "q": "Which comparison is correct?",
        "a": [
          "99,999 < 100,000",
          "99,999 > 100,000",
          "99,999 = 100,000"
        ],
        "correct": 0,
        "why": "One more digit."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1",
    "challenge": "Order 507,090; 570,009; 507,900; 570,090 from smallest to largest and explain the decisive digits.",
    "model": "507,090; 507,900; 570,009; 570,090. Compare ten thousands then hundreds or tens.",
    "extension": "Make two different six-digit numbers using 0, 1, 2, 4, 7, 8 once. Ensure their difference is exactly 90 and explain.",
    "extensionModel": "Example 874,210 and 874,120; 210 − 120 = 90."
  },
  {
    "id": "t1ainversepowers",
    "s": "Maths",
    "topic": "Term 1A · Numbers and the number system",
    "title": "Place-value transformations and inverse chains",
    "goal": "Solve missing factors and reverse successive place-value changes.",
    "lesson": "Multiplying and dividing by 10 or 100 are inverse operations. Work backwards through a chain in reverse order.",
    "example": "Start with 530, multiply by 100, divide by 10: 530 → 53,000 → 5,300. Reverse by ×10 then ÷100.",
    "qs": [
      {
        "q": "24 × 10 × 10",
        "a": [
          "2,400",
          "240",
          "24,000"
        ],
        "correct": 0,
        "why": "Two tens multiply to 100."
      },
      {
        "q": "7,000 ÷ 10 × 100",
        "a": [
          "700",
          "70,000",
          "7,000"
        ],
        "correct": 1,
        "why": "700 × 100."
      },
      {
        "q": "__ ÷ 100 = 63",
        "a": [
          "630",
          "63,000",
          "6,300"
        ],
        "correct": 2,
        "why": "Inverse ×100."
      },
      {
        "q": "__ × 100 = 8,400",
        "a": [
          "84",
          "840",
          "8"
        ],
        "correct": 0,
        "why": "Inverse ÷100."
      },
      {
        "q": "Which undoes ×100 then ÷10?",
        "a": [
          "×100 then ÷10",
          "×10 then ÷100",
          "÷10 then ×100"
        ],
        "correct": 1,
        "why": "Reverse order and operation."
      },
      {
        "q": "Start 43, finish 430. Operation?",
        "a": [
          "÷10",
          "×100",
          "×10"
        ],
        "correct": 2,
        "why": "Tenfold increase."
      },
      {
        "q": "Which chain leaves 280 unchanged?",
        "a": [
          "×100 then ÷100",
          "×10 then ÷100",
          "÷10 then ÷10"
        ],
        "correct": 0,
        "why": "Inverse pair."
      },
      {
        "q": "54,000 ÷ 10 ÷ 100",
        "a": [
          "5,400",
          "54",
          "540"
        ],
        "correct": 1,
        "why": "Divide by 1,000."
      },
      {
        "q": "__ × 10 ÷ 100 = 25",
        "a": [
          "2,500",
          "25",
          "250"
        ],
        "correct": 2,
        "why": "Overall ÷10."
      },
      {
        "q": "Which equation is true?",
        "a": [
          "16 × 100 = 160 × 10",
          "16 × 100 = 160 ÷ 10",
          "16 × 10 = 160 × 10"
        ],
        "correct": 0,
        "why": "Both sides equal 1,600."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am1",
    "challenge": "Complete and reverse: □ × 100 ÷ 10 = 7,200. Show each step.",
    "model": "Start 720; 720 × 100 = 72,000; ÷10 = 7,200. Reverse ×10 then ÷100.",
    "extension": "Find two different two-step chains using ×10, ×100, ÷10 or ÷100 which take 350 to 3,500, or explain why there is only one order pair.",
    "extensionModel": "×100 then ÷10, or ÷10 then ×100; both have net ×10."
  },
  {
    "id": "t1aseconds",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Measuring short durations",
    "goal": "Use minutes and seconds in practical measurements.",
    "lesson": "Convert each duration to seconds before comparing. Convert back by grouping 60 seconds into a minute.",
    "example": "A runner takes 2 min 8 s = 128 s, while another takes 119 s = 1 min 59 s; the second runner is 9 s faster.",
    "qs": [
      {
        "q": "1 min 18 s in seconds?",
        "a": [
          "78",
          "118",
          "68"
        ],
        "correct": 0,
        "why": "60 + 18."
      },
      {
        "q": "135 s equals?",
        "a": [
          "2 min 35 s",
          "2 min 15 s",
          "1 min 35 s"
        ],
        "correct": 1,
        "why": "120 + 15."
      },
      {
        "q": "Which is shorter?",
        "a": [
          "1 min 45 s",
          "2 min",
          "95 s"
        ],
        "correct": 2,
        "why": "95 < 105 < 120."
      },
      {
        "q": "3 min 7 s equals?",
        "a": [
          "187 s",
          "307 s",
          "177 s"
        ],
        "correct": 0,
        "why": "180 + 7."
      },
      {
        "q": "Difference between 78 s and 91 s?",
        "a": [
          "169 s",
          "13 s",
          "17 s"
        ],
        "correct": 1,
        "why": "91 − 78."
      },
      {
        "q": "2 min 50 s + 20 s?",
        "a": [
          "2 min 70 s",
          "3 min 20 s",
          "3 min 10 s"
        ],
        "correct": 2,
        "why": "70 s = 1 min 10 s."
      },
      {
        "q": "5 min minus 45 s?",
        "a": [
          "4 min 15 s",
          "4 min 45 s",
          "5 min 45 s"
        ],
        "correct": 0,
        "why": "300 − 45 = 255."
      },
      {
        "q": "A timer counts from 1:30 down to 0:48. Elapsed?",
        "a": [
          "38 s",
          "42 s",
          "82 s"
        ],
        "correct": 1,
        "why": "90 − 48."
      },
      {
        "q": "Three 40-second rounds?",
        "a": [
          "1 min 20 s",
          "3 min",
          "2 min"
        ],
        "correct": 2,
        "why": "120 s."
      },
      {
        "q": "Closest to 2 min?",
        "a": [
          "117 s",
          "108 s",
          "130 s"
        ],
        "correct": 0,
        "why": "Difference 3 seconds."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "Record times 1 min 42 s, 96 s and 1 min 39 s in seconds. Rank fastest to slowest.",
    "model": "102 s, 96 s, 99 s; 96, 99, 102.",
    "extension": "Design a 4-minute exercise circuit of three different timed activities with a 15-second rest between activities. Give a schedule that adds to four minutes.",
    "extensionModel": "Example 60 + 15 + 75 + 15 + 75 = 240 s."
  },
  {
    "id": "t1acalendar",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Days, weeks and calendars",
    "goal": "Read calendar information and count dates correctly.",
    "lesson": "Weeks contain seven days. To count elapsed days, do not count the starting date; counting inclusive dates is different.",
    "example": "If Monday is the 3rd, the following Monday is the 10th: seven days later.",
    "qs": [
      {
        "q": "Monday 3rd plus 7 days?",
        "a": [
          "Monday 10th",
          "Sunday 9th",
          "Tuesday 11th"
        ],
        "correct": 0,
        "why": "One week later."
      },
      {
        "q": "14 days equals?",
        "a": [
          "3 weeks",
          "2 weeks",
          "1 week 4 days"
        ],
        "correct": 1,
        "why": "14 ÷ 7."
      },
      {
        "q": "Wednesday 8th plus 3 days?",
        "a": [
          "Friday 10th",
          "Sunday 12th",
          "Saturday 11th"
        ],
        "correct": 2,
        "why": "Count three days."
      },
      {
        "q": "Friday 21st minus 4 days?",
        "a": [
          "Monday 17th",
          "Tuesday 18th",
          "Sunday 16th"
        ],
        "correct": 0,
        "why": "Count back four."
      },
      {
        "q": "30-day month, day after the 30th?",
        "a": [
          "29th",
          "1st next month",
          "31st"
        ],
        "correct": 1,
        "why": "New month begins."
      },
      {
        "q": "From 12th to 19th elapsed days?",
        "a": [
          "8",
          "6",
          "7"
        ],
        "correct": 2,
        "why": "19 − 12."
      },
      {
        "q": "Including both 12th and 19th, how many dates?",
        "a": [
          "8",
          "7",
          "6"
        ],
        "correct": 0,
        "why": "Count endpoints too."
      },
      {
        "q": "3 weeks 2 days?",
        "a": [
          "21 days",
          "23 days",
          "32 days"
        ],
        "correct": 1,
        "why": "21 + 2."
      },
      {
        "q": "If 1st is Tuesday, 15th is?",
        "a": [
          "Monday",
          "Wednesday",
          "Tuesday"
        ],
        "correct": 2,
        "why": "Two weeks later."
      },
      {
        "q": "Which lasts longest?",
        "a": [
          "22 days",
          "3 weeks",
          "2 weeks 5 days"
        ],
        "correct": 0,
        "why": "22 > 21 > 19."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "Draw a calendar strip beginning Tuesday 1st for 14 dates. Mark the Fridays and explain your pattern.",
    "model": "Fridays 4th and 11th, seven days apart.",
    "extension": "An event runs from 6th to 10th inclusive. A second begins three days after it ends. Give its start date and number of dates in the first event.",
    "extensionModel": "13th; five dates, 6–10 inclusive."
  },
  {
    "id": "t1aanalogue",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Reading and drawing analogue clocks",
    "goal": "Interpret hour and minute hand positions precisely.",
    "lesson": "The hour hand moves continuously, not just on the hour. The minute hand points to five-minute marks; count small marks for individual minutes.",
    "example": "At 2:35, the minute hand points at 7; the hour hand is between 2 and 3, nearer 3.",
    "qs": [
      {
        "q": "Minute hand at 4?",
        "a": [
          "20 min",
          "4 min",
          "40 min"
        ],
        "correct": 0,
        "why": "4 × 5."
      },
      {
        "q": "Hour hand between 6 and 7, minute hand at 6?",
        "a": [
          "6:06",
          "6:30",
          "7:30"
        ],
        "correct": 1,
        "why": "Half past six."
      },
      {
        "q": "Minute hand at 11, hour hand just before 4?",
        "a": [
          "4:55",
          "4:05",
          "3:55"
        ],
        "correct": 2,
        "why": "Five to four."
      },
      {
        "q": "At 9:10 where is hour hand?",
        "a": [
          "Just past 9",
          "Exactly 10",
          "Just before 9"
        ],
        "correct": 0,
        "why": "Ten minutes into nine."
      },
      {
        "q": "Minute hand three small ticks after 2?",
        "a": [
          "12 min",
          "13 min",
          "23 min"
        ],
        "correct": 1,
        "why": "10 + 3."
      },
      {
        "q": "At 5:45 hour hand is?",
        "a": [
          "Exactly 5",
          "Between 4 and 5",
          "Nearer 6 than 5"
        ],
        "correct": 2,
        "why": "45 minutes into five."
      },
      {
        "q": "Twenty to eight?",
        "a": [
          "7:40",
          "8:20",
          "8:40"
        ],
        "correct": 0,
        "why": "20 before eight."
      },
      {
        "q": "At 12:05 minute hand points to?",
        "a": [
          "12",
          "1",
          "5"
        ],
        "correct": 1,
        "why": "Five minutes."
      },
      {
        "q": "At 1:50 hour hand?",
        "a": [
          "Exactly 1",
          "Nearer 12",
          "Nearer 2 than 1"
        ],
        "correct": 2,
        "why": "50 minutes into one."
      },
      {
        "q": "Minute hand moves 15 min: fraction of turn?",
        "a": [
          "Quarter",
          "Half",
          "Whole"
        ],
        "correct": 0,
        "why": "15/60 = 1/4."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "Draw faces showing 10:25, 3:50 and 12:05. Describe both hands for each.",
    "model": "Minute hand at 5, 10, 1; hour hand just under halfway to 11, near 4, just after 12.",
    "extension": "Explain why drawing the hour hand exactly on 8 at 8:55 is incorrect. Draw a corrected face.",
    "extensionModel": "55 minutes into eight means the hour hand is nearly at nine."
  },
  {
    "id": "t1adaynight",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "AM, PM and daily routines",
    "goal": "Use 12-hour notation to sequence events across a day.",
    "lesson": "AM runs from midnight to before midday; PM runs from midday to before midnight. Use 24-hour time as a comparison tool.",
    "example": "8:15 am comes before 12:10 pm, which comes before 6:45 pm.",
    "qs": [
      {
        "q": "Which is earlier?",
        "a": [
          "7:40 am",
          "7:15 pm",
          "12:05 pm"
        ],
        "correct": 0,
        "why": "Morning comes first."
      },
      {
        "q": "12:00 am means?",
        "a": [
          "Afternoon",
          "Midnight",
          "Midday"
        ],
        "correct": 1,
        "why": "Start of day."
      },
      {
        "q": "12:00 pm means?",
        "a": [
          "Midnight",
          "Evening",
          "Midday"
        ],
        "correct": 2,
        "why": "Middle of day."
      },
      {
        "q": "School begins 8:30 am and ends 3 pm. End is?",
        "a": [
          "15:00",
          "03:00",
          "13:00"
        ],
        "correct": 0,
        "why": "3 pm + 12."
      },
      {
        "q": "Which order is correct?",
        "a": [
          "12 pm, 9 am, 2 pm",
          "9 am, 12 pm, 2 pm",
          "2 pm, 9 am, 12 pm"
        ],
        "correct": 1,
        "why": "Time order."
      },
      {
        "q": "11:55 am plus 10 min?",
        "a": [
          "12:05 am",
          "11:65 am",
          "12:05 pm"
        ],
        "correct": 2,
        "why": "Cross midday."
      },
      {
        "q": "11:50 pm plus 20 min?",
        "a": [
          "12:10 am next day",
          "12:10 pm",
          "11:70 pm"
        ],
        "correct": 0,
        "why": "Cross midnight."
      },
      {
        "q": "Which is a morning time?",
        "a": [
          "13:30",
          "00:45",
          "19:00"
        ],
        "correct": 1,
        "why": "After midnight."
      },
      {
        "q": "4:05 pm equals?",
        "a": [
          "04:05",
          "14:05",
          "16:05"
        ],
        "correct": 2,
        "why": "Add twelve."
      },
      {
        "q": "Which is later?",
        "a": [
          "8 pm",
          "11 am",
          "12 pm"
        ],
        "correct": 0,
        "why": "Evening follows midday."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "Put these events in order and write 24-hour times: dinner 6:20 pm, breakfast 7:05 am, lunch 12:15 pm, bedtime 9:30 pm.",
    "model": "07:05, 12:15, 18:20, 21:30.",
    "extension": "Write a fictional daily routine with five times, including one before noon and one after noon. Explain how you avoided AM/PM confusion.",
    "extensionModel": "Accept accurate 12-/24-hour equivalents and chronological order."
  },
  {
    "id": "t1atimeline",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Finding start and finish times",
    "goal": "Solve forward and backward time problems using a timeline.",
    "lesson": "A start plus duration gives the finish. A finish minus duration gives the start. Break a duration at the hour.",
    "example": "A workshop ends 14:10 and lasts 45 minutes: back 10 to 14:00 and 35 to 13:25.",
    "qs": [
      {
        "q": "Start 09:35, duration 20 min?",
        "a": [
          "09:55",
          "10:05",
          "09:15"
        ],
        "correct": 0,
        "why": "Add twenty."
      },
      {
        "q": "Start 10:45, duration 35 min?",
        "a": [
          "10:80",
          "11:20",
          "11:35"
        ],
        "correct": 1,
        "why": "15 + 20."
      },
      {
        "q": "Finish 12:05, duration 25 min. Start?",
        "a": [
          "11:50",
          "12:30",
          "11:40"
        ],
        "correct": 2,
        "why": "Back 5 then 20."
      },
      {
        "q": "Start 15:15, duration 1 h 10 min?",
        "a": [
          "16:25",
          "16:15",
          "15:25"
        ],
        "correct": 0,
        "why": "Add 70 min."
      },
      {
        "q": "Finish 17:00, duration 90 min. Start?",
        "a": [
          "15:10",
          "15:30",
          "16:30"
        ],
        "correct": 1,
        "why": "Back 1 h 30."
      },
      {
        "q": "Start 08:55, duration 5 min?",
        "a": [
          "08:60",
          "09:05",
          "09:00"
        ],
        "correct": 2,
        "why": "Next hour."
      },
      {
        "q": "Finish 00:15, duration 30 min. Start?",
        "a": [
          "23:45 previous day",
          "00:45",
          "23:15 same day"
        ],
        "correct": 0,
        "why": "Cross midnight."
      },
      {
        "q": "Start 13:20, finish 14:05. Duration?",
        "a": [
          "35 min",
          "45 min",
          "85 min"
        ],
        "correct": 1,
        "why": "40 + 5."
      },
      {
        "q": "Which equation finds start?",
        "a": [
          "Finish + duration",
          "Duration − finish",
          "Finish − duration"
        ],
        "correct": 2,
        "why": "Reverse addition."
      },
      {
        "q": "A 25-min task starts 09:50 then 10-min break. Finish break?",
        "a": [
          "10:25",
          "10:15",
          "10:35"
        ],
        "correct": 0,
        "why": "09:50 + 35 min."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "A club finishes at 16:25 and lasts 1 h 15 min. Draw a backward timeline.",
    "model": "15:10 start; back 25 to 16:00, then 50 to 15:10.",
    "extension": "A film ends 19:05. It lasts 1 h 40 min, including a 10-minute interval. Find start and actual film duration.",
    "extensionModel": "17:25; actual film 90 minutes."
  },
  {
    "id": "t1abusgrid",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Reading a two-way timetable",
    "goal": "Use rows and columns to retrieve and compare journey information.",
    "lesson": "A timetable has stops in one direction and services in another. Follow the same service column down the stops; do not combine times from different buses.",
    "example": "Bus A: Park 08:05, School 08:20, Pier 08:45. Bus B: Park 08:25, School 08:42, Pier 09:00.",
    "qs": [
      {
        "q": "Bus A leaves Park when?",
        "a": [
          "08:05",
          "08:20",
          "08:25"
        ],
        "correct": 0,
        "why": "Read the first stop for A."
      },
      {
        "q": "Bus B reaches School when?",
        "a": [
          "09:00",
          "08:42",
          "08:20"
        ],
        "correct": 1,
        "why": "Read B at School."
      },
      {
        "q": "A: Park to School duration?",
        "a": [
          "17 min",
          "25 min",
          "15 min"
        ],
        "correct": 2,
        "why": "08:20 − 08:05."
      },
      {
        "q": "B: School to Pier duration?",
        "a": [
          "18 min",
          "25 min",
          "22 min"
        ],
        "correct": 0,
        "why": "09:00 − 08:42."
      },
      {
        "q": "A: Park to Pier duration?",
        "a": [
          "20 min",
          "40 min",
          "35 min"
        ],
        "correct": 1,
        "why": "08:45 − 08:05."
      },
      {
        "q": "Which bus reaches Pier first?",
        "a": [
          "B",
          "Same time",
          "A"
        ],
        "correct": 2,
        "why": "08:45 before 09:00."
      },
      {
        "q": "Arrive Park 08:10. Earliest bus?",
        "a": [
          "B",
          "A",
          "Neither"
        ],
        "correct": 0,
        "why": "A already left."
      },
      {
        "q": "B: Park to Pier duration?",
        "a": [
          "25 min",
          "35 min",
          "40 min"
        ],
        "correct": 1,
        "why": "09:00 − 08:25."
      },
      {
        "q": "Which service takes less time overall?",
        "a": [
          "A",
          "Both equal",
          "B"
        ],
        "correct": 2,
        "why": "35 < 40."
      },
      {
        "q": "Time between departures at Park?",
        "a": [
          "20 min",
          "22 min",
          "15 min"
        ],
        "correct": 0,
        "why": "08:25 − 08:05."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "Copy the two-service timetable as a table. Add a Bus C leaving Park at 08:45, taking 16 min to School and 19 more to Pier.",
    "model": "C: Park 08:45; School 09:01; Pier 09:20.",
    "extension": "You need to reach the Pier before 09:10 and cannot reach Park until 08:15. Explain which bus works and your total time if you arrive Park at 08:15.",
    "extensionModel": "B: wait 10 min, journey 35 min, total 45 min; arrive 09:00."
  },
  {
    "id": "t1ajourney",
    "s": "Maths",
    "topic": "Term 1A · Time and timetables",
    "title": "Planning journeys with waiting times",
    "goal": "Combine travel, waiting and deadline constraints.",
    "lesson": "Total elapsed time includes waiting as well as travel. Work backwards from a deadline to check a plan is possible.",
    "example": "Leave at 08:10, walk 12 minutes, wait 8 minutes, bus takes 25 minutes: arrive 08:55.",
    "qs": [
      {
        "q": "Walk 12 min, wait 8, bus 25. Total?",
        "a": [
          "45 min",
          "37 min",
          "35 min"
        ],
        "correct": 0,
        "why": "12 + 8 + 25."
      },
      {
        "q": "Start 09:15, total 45 min. Arrival?",
        "a": [
          "10:15",
          "10:00",
          "09:60"
        ],
        "correct": 1,
        "why": "Add duration."
      },
      {
        "q": "Deadline 11:00, journey 35 min. Latest start?",
        "a": [
          "10:35",
          "11:35",
          "10:25"
        ],
        "correct": 2,
        "why": "Subtract 35."
      },
      {
        "q": "Train arrives 12:10, next leaves 12:24. Wait?",
        "a": [
          "14 min",
          "24 min",
          "34 min"
        ],
        "correct": 0,
        "why": "24 − 10."
      },
      {
        "q": "Two legs 25 and 35 min, wait 10. Total?",
        "a": [
          "80 min",
          "70 min",
          "60 min"
        ],
        "correct": 1,
        "why": "25 + 35 + 10."
      },
      {
        "q": "Arrive 14:05, deadline 14:20. Spare time?",
        "a": [
          "25 min",
          "5 min",
          "15 min"
        ],
        "correct": 2,
        "why": "20 − 5."
      },
      {
        "q": "A leaves 09:00 arrives 09:40; B 09:15 arrives 09:45. Earlier arrival?",
        "a": [
          "A",
          "B",
          "Same"
        ],
        "correct": 0,
        "why": "09:40 earlier."
      },
      {
        "q": "Which journey shorter?",
        "a": [
          "Same",
          "B (30 min)",
          "A (40 min)"
        ],
        "correct": 1,
        "why": "30 < 40."
      },
      {
        "q": "Leave 10:50, travel 20, wait 10, travel 15. Arrive?",
        "a": [
          "11:25",
          "11:45",
          "11:35"
        ],
        "correct": 2,
        "why": "45 minutes later."
      },
      {
        "q": "Why include a buffer?",
        "a": [
          "Allow for delays",
          "Make journey longer on purpose",
          "Ignore deadlines"
        ],
        "correct": 0,
        "why": "Buffer protects arrival time."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am2",
    "challenge": "Plan to reach a library by 10:30. Walk 15 min to bus, wait 10 min, ride 25 min, walk 5 min. Find latest departure.",
    "model": "55 minutes total; leave by 09:35.",
    "extension": "Two routes: A departs 09:10, rides 40 min, then walks 8; B departs 09:25, rides 20, then walks 12. Which arrives earlier and by how much?",
    "extensionModel": "A 09:58; B 09:57; B one minute earlier."
  },
  {
    "id": "t1aequations",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Equality and balanced equations",
    "goal": "Understand the equals sign as a balance, not a command to calculate.",
    "lesson": "Both sides of an equals sign have the same value. Adjust one addend and compensate in the other to preserve the sum.",
    "example": "38 + 27 = 40 + 25 because moving 2 from 27 to 38 keeps the total unchanged.",
    "qs": [
      {
        "q": "36 + 24 = 30 + __",
        "a": [
          "30",
          "24",
          "60"
        ],
        "correct": 0,
        "why": "Both equal 60."
      },
      {
        "q": "72 − 19 = 73 − __",
        "a": [
          "19",
          "20",
          "18"
        ],
        "correct": 1,
        "why": "Increase both by one."
      },
      {
        "q": "Which is balanced?",
        "a": [
          "18 + 12 = 20 + 12",
          "18 + 12 = 18 − 12",
          "18 + 12 = 20 + 10"
        ],
        "correct": 2,
        "why": "Both sides equal 30."
      },
      {
        "q": "56 + 17 = 57 + __",
        "a": [
          "16",
          "18",
          "17"
        ],
        "correct": 0,
        "why": "Compensate by subtracting 1."
      },
      {
        "q": "82 − 29 = 83 − __",
        "a": [
          "29",
          "30",
          "28"
        ],
        "correct": 1,
        "why": "Increase both by one."
      },
      {
        "q": "44 + __ = 45 + 18",
        "a": [
          "17",
          "18",
          "19"
        ],
        "correct": 2,
        "why": "Right total 63."
      },
      {
        "q": "100 − 38 = 99 − __",
        "a": [
          "37",
          "39",
          "38"
        ],
        "correct": 0,
        "why": "Decrease both by one."
      },
      {
        "q": "Which preserves sum 29 + 16?",
        "a": [
          "29 + 15",
          "30 + 15",
          "30 + 16"
        ],
        "correct": 1,
        "why": "One up, one down."
      },
      {
        "q": "Which preserves difference 61 − 28?",
        "a": [
          "63 − 28",
          "61 − 30",
          "63 − 30"
        ],
        "correct": 2,
        "why": "Both increase by two."
      },
      {
        "q": "What does = mean?",
        "a": [
          "Both sides have equal value",
          "Only calculate left to right",
          "The next number is larger"
        ],
        "correct": 0,
        "why": "Equality is balance."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3",
    "challenge": "Complete three balanced equations: 48 + 26 = 50 + □; 93 − 38 = 95 − □; 27 + □ = 30 + 15.",
    "model": "24; 40; 18. Explain both sides have the same value.",
    "extension": "Write two equivalent forms of 198 + 357 and two of 503 − 198. Explain compensation.",
    "extensionModel": "200 + 355; 197 + 358. 505 − 200; 500 − 195."
  },
  {
    "id": "t1apartition",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Composing and decomposing numbers",
    "goal": "Partition numbers flexibly to support addition and subtraction.",
    "lesson": "A number can be regrouped in many equivalent ways, including exchanging thousands for hundreds or hundreds for tens.",
    "example": "4,205 = 4,000 + 200 + 5 = 3,000 + 1,200 + 5. Flexible partitioning helps subtract 600.",
    "qs": [
      {
        "q": "Which equals 3,425?",
        "a": [
          "3,000 + 400 + 20 + 5",
          "3,000 + 40 + 20 + 5",
          "3,400 + 25 + 5"
        ],
        "correct": 0,
        "why": "Place values."
      },
      {
        "q": "4,000 exchanged into hundreds?",
        "a": [
          "400",
          "40",
          "4"
        ],
        "correct": 1,
        "why": "4,000 ÷ 100."
      },
      {
        "q": "Which equals 2,300?",
        "a": [
          "2,000 + 30",
          "1,200 + 1,000",
          "1,000 + 1,300"
        ],
        "correct": 2,
        "why": "Add parts."
      },
      {
        "q": "Seven hundreds equal how many tens?",
        "a": [
          "70",
          "7",
          "700"
        ],
        "correct": 0,
        "why": "Each hundred has 10 tens."
      },
      {
        "q": "5,012 = 4,000 + __ + 12",
        "a": [
          "10",
          "1,000",
          "100"
        ],
        "correct": 1,
        "why": "Remaining thousand."
      },
      {
        "q": "Split 68 to subtract from 204 efficiently.",
        "a": [
          "6 + 2",
          "60 + 18",
          "4 + 64"
        ],
        "correct": 2,
        "why": "Subtract four to reach 200, then 64."
      },
      {
        "q": "Which is a valid split of 790?",
        "a": [
          "700 + 90",
          "700 + 9",
          "79 + 90"
        ],
        "correct": 0,
        "why": "Sum equals 790."
      },
      {
        "q": "3,000 + 14 hundreds?",
        "a": [
          "3,014",
          "4,400",
          "3,140"
        ],
        "correct": 1,
        "why": "14 hundreds = 1,400."
      },
      {
        "q": "Regroup 602 as 5 hundreds + __ tens + 2 ones.",
        "a": [
          "1",
          "6",
          "10"
        ],
        "correct": 2,
        "why": "Exchange 100 for 10 tens."
      },
      {
        "q": "Which equals 5,006?",
        "a": [
          "4,000 + 1,006",
          "5,000 + 60",
          "500 + 6"
        ],
        "correct": 0,
        "why": "Add parts."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3",
    "challenge": "Write three different partitions of 6,304, including one with more than nine hundreds.",
    "model": "6,000 + 300 + 4; 5,000 + 1,300 + 4; 6,000 + 290 + 14.",
    "extension": "Use flexible partitioning to calculate 3,002 − 786. Show each exchange or mental step.",
    "extensionModel": "3,002 − 800 + 14 = 2,216; or valid regrouping."
  },
  {
    "id": "t1aadd",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Column addition across place values",
    "goal": "Add larger whole numbers, including multiple regroupings.",
    "lesson": "Write digits in the correct columns. When a column totals ten or more, record the ones and regroup the tens into the next column.",
    "example": "28,746 + 13,985 = 42,731; regroup from ones through thousands.",
    "qs": [
      {
        "q": "5,784 + 2,697",
        "a": [
          "8,481",
          "8,371",
          "7,481"
        ],
        "correct": 0,
        "why": "Add aligned columns."
      },
      {
        "q": "14,806 + 7,295",
        "a": [
          "22,011",
          "22,101",
          "21,101"
        ],
        "correct": 1,
        "why": "Regroup across columns."
      },
      {
        "q": "39,999 + 2",
        "a": [
          "39,991",
          "40,002",
          "40,001"
        ],
        "correct": 2,
        "why": "Carry through nines."
      },
      {
        "q": "6,030 + 4,078",
        "a": [
          "10,108",
          "10,018",
          "9,108"
        ],
        "correct": 0,
        "why": "Add aligned places."
      },
      {
        "q": "7,687 + 1,326",
        "a": [
          "9,103",
          "9,013",
          "8,913"
        ],
        "correct": 1,
        "why": "Regroup."
      },
      {
        "q": "52,406 + 8,759",
        "a": [
          "60,165",
          "61,065",
          "61,165"
        ],
        "correct": 2,
        "why": "Add columns."
      },
      {
        "q": "800 + 79 + 6",
        "a": [
          "885",
          "875",
          "895"
        ],
        "correct": 0,
        "why": "Combine place values."
      },
      {
        "q": "Which is sensible for 18,998 + 3,004?",
        "a": [
          "23,002",
          "22,002",
          "21,002"
        ],
        "correct": 1,
        "why": "Near 19,000 + 3,000."
      },
      {
        "q": "In 7 + 8 ones, regroup?",
        "a": [
          "15 tens",
          "5 tens and 1 one",
          "1 ten and 5 ones"
        ],
        "correct": 2,
        "why": "15 ones."
      },
      {
        "q": "6,999 + 6,999",
        "a": [
          "13,998",
          "12,998",
          "13,898"
        ],
        "correct": 0,
        "why": "7,000 + 7,000 − 2."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3",
    "challenge": "Calculate 47,586 + 28,749 and explain two exchanges.",
    "model": "76,335. Ones 6+9=15; tens 8+4+1=13; hundreds 5+7+1=13; thousands 7+8+1=16.",
    "extension": "Three classes collect 1,486, 2,975 and 3,608 points. Show written addition and check with an estimate.",
    "extensionModel": "8,069; estimate 1,500 + 3,000 + 3,600 = 8,100."
  },
  {
    "id": "t1asubtract",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Column subtraction across zeros",
    "goal": "Regroup across empty place values and check with addition.",
    "lesson": "If the next column has zero, exchange from the nearest non-zero column and pass the value along. Check by adding the difference to the subtracted number.",
    "example": "20,004 − 8,759 = 11,245. Addition check: 11,245 + 8,759 = 20,004.",
    "qs": [
      {
        "q": "9,000 − 3,486",
        "a": [
          "5,514",
          "5,524",
          "6,514"
        ],
        "correct": 0,
        "why": "Regroup across zeros."
      },
      {
        "q": "12,005 − 4,786",
        "a": [
          "8,219",
          "7,219",
          "7,229"
        ],
        "correct": 1,
        "why": "Exchange from thousands."
      },
      {
        "q": "30,000 − 1",
        "a": [
          "29,990",
          "30,001",
          "29,999"
        ],
        "correct": 2,
        "why": "One less."
      },
      {
        "q": "6,102 − 2,987",
        "a": [
          "3,115",
          "3,125",
          "4,115"
        ],
        "correct": 0,
        "why": "Regroup."
      },
      {
        "q": "80,030 − 19,058",
        "a": [
          "60,982",
          "60,972",
          "61,972"
        ],
        "correct": 1,
        "why": "Exchange through zeros."
      },
      {
        "q": "4,800 − 786",
        "a": [
          "4,024",
          "3,014",
          "4,014"
        ],
        "correct": 2,
        "why": "Align digits."
      },
      {
        "q": "Which checks 6,000 − 1,857 = 4,143?",
        "a": [
          "4,143 + 1,857 = 6,000",
          "4,143 − 1,857 = 6,000",
          "6,000 + 1,857 = 4,143"
        ],
        "correct": 0,
        "why": "Inverse."
      },
      {
        "q": "When a tens column is zero, what can be exchanged?",
        "a": [
          "One ten for ten hundreds",
          "One hundred for ten tens",
          "One one for ten tens"
        ],
        "correct": 1,
        "why": "Equivalent values."
      },
      {
        "q": "25,010 − 7,999",
        "a": [
          "17,001",
          "18,011",
          "17,011"
        ],
        "correct": 2,
        "why": "Subtract 8,000 then add 1."
      },
      {
        "q": "Which is near 12,000 − 3,900?",
        "a": [
          "8,100",
          "15,900",
          "9,900"
        ],
        "correct": 0,
        "why": "Estimate difference."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3",
    "challenge": "Calculate 50,002 − 18,675. Show regrouping and inverse check.",
    "model": "31,327; 31,327 + 18,675 = 50,002.",
    "extension": "A stadium has 26,000 tickets; 18,946 sold. Then 125 more sell. How many remain?",
    "extensionModel": "26,000 − 18,946 − 125 = 6,929."
  },
  {
    "id": "t1awordproblems",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Multi-step addition and subtraction problems",
    "goal": "Represent a situation, choose operations and explain an answer in context.",
    "lesson": "Read the question, identify the quantities and what changes. Draw a bar model or write a calculation for each step, then check the result.",
    "example": "A shop had 2,480 pencils, sold 675, then received 540: 2,480 − 675 + 540 = 2,345.",
    "qs": [
      {
        "q": "School has 385 pupils, 46 join, 18 leave. Total?",
        "a": [
          "413",
          "449",
          "431"
        ],
        "correct": 0,
        "why": "385 + 46 − 18."
      },
      {
        "q": "A team scores 1,245 then 986. Total?",
        "a": [
          "2,241",
          "2,231",
          "2,131"
        ],
        "correct": 1,
        "why": "Add scores."
      },
      {
        "q": "Target 5,000, collected 3,786. More needed?",
        "a": [
          "1,224",
          "8,786",
          "1,214"
        ],
        "correct": 2,
        "why": "Find difference."
      },
      {
        "q": "A has 860, B has 125 fewer. B?",
        "a": [
          "735",
          "985",
          "745"
        ],
        "correct": 0,
        "why": "Subtract 125."
      },
      {
        "q": "A 735, B 860. Combined?",
        "a": [
          "1,605",
          "1,595",
          "1,495"
        ],
        "correct": 1,
        "why": "Add both."
      },
      {
        "q": "Store 4,000, sells 1,298 and 764. Left?",
        "a": [
          "2,062",
          "2,938",
          "1,938"
        ],
        "correct": 2,
        "why": "4,000 − 2,062."
      },
      {
        "q": "Which expression represents gain 210 then loss 60 from 720?",
        "a": [
          "720 + 210 − 60",
          "720 − 210 + 60",
          "720 + 210 + 60"
        ],
        "correct": 0,
        "why": "Gain then loss."
      },
      {
        "q": "A walk 4,600 m, another 3,850 m. Difference?",
        "a": [
          "850 m",
          "750 m",
          "8,450 m"
        ],
        "correct": 1,
        "why": "Subtract."
      },
      {
        "q": "Budget 2,500; spent 1,245 and 390. Left?",
        "a": [
          "965",
          "1,635",
          "865"
        ],
        "correct": 2,
        "why": "2,500 − 1,635."
      },
      {
        "q": "A number is 450 more than 1,870. Then subtract 180.",
        "a": [
          "2,140",
          "2,500",
          "1,600"
        ],
        "correct": 0,
        "why": "1,870 + 450 − 180."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3",
    "challenge": "A school fair raises 8,240 baht, spends 2,785 on materials and receives another 1,396. Write a calculation and explain the result.",
    "model": "8,240 − 2,785 + 1,396 = 6,851 baht.",
    "extension": "Create a two-step comparison problem involving three classes; draw a bar model and solve it.",
    "extensionModel": "Accept a coherent problem, correct operations and context-labelled answer."
  },
  {
    "id": "t1aprove",
    "s": "Maths",
    "topic": "Term 1A · Addition and subtraction of whole numbers",
    "title": "Testing conjectures and finding counterexamples",
    "goal": "Distinguish a generalisation, example, counterexample and explanation.",
    "lesson": "A counterexample disproves an always statement. Examples can suggest a pattern but explaining with pairs or structure makes an argument stronger.",
    "example": "Claim: an even number plus an odd number is even. Counterexample: 8 + 5 = 13. A paired group plus one leftover gives an odd result.",
    "qs": [
      {
        "q": "Counterexample to every even number ending in 0?",
        "a": [
          "14",
          "20",
          "30"
        ],
        "correct": 0,
        "why": "14 is even but ends in 4."
      },
      {
        "q": "Which is always true?",
        "a": [
          "Even + odd is even",
          "Even + even is even",
          "Odd + odd is odd"
        ],
        "correct": 1,
        "why": "Pairs plus pairs."
      },
      {
        "q": "Counterexample to all odd numbers less than 10?",
        "a": [
          "7",
          "3",
          "11"
        ],
        "correct": 2,
        "why": "11 is odd and greater."
      },
      {
        "q": "Which is a proof idea for odd + odd?",
        "a": [
          "Two leftovers form a pair",
          "One example only",
          "Choose larger numbers"
        ],
        "correct": 0,
        "why": "Pairing works generally."
      },
      {
        "q": "Claim: odd minus even is even. Counterexample?",
        "a": [
          "9 − 3 = 6",
          "9 − 2 = 7",
          "8 − 2 = 6"
        ],
        "correct": 1,
        "why": "7 is odd."
      },
      {
        "q": "Even minus even (non-negative) is?",
        "a": [
          "Odd",
          "Always zero",
          "Even"
        ],
        "correct": 2,
        "why": "Pairs removed from pairs."
      },
      {
        "q": "Which disproves every sum of two odd numbers being divisible by 4?",
        "a": [
          "3 + 3 = 6",
          "1 + 3 = 4",
          "3 + 5 = 8"
        ],
        "correct": 0,
        "why": "6 is not divisible by 4."
      },
      {
        "q": "Which is sometimes true?",
        "a": [
          "Even plus odd is even.",
          "Two even numbers have sum divisible by 4.",
          "Two odd numbers have odd sum."
        ],
        "correct": 1,
        "why": "2+2=4 but 2+4=6."
      },
      {
        "q": "What is a conjecture?",
        "a": [
          "An answer without a question",
          "A proven rule by definition",
          "A statement to test"
        ],
        "correct": 2,
        "why": "Investigate evidence."
      },
      {
        "q": "Odd + odd + odd is?",
        "a": [
          "Odd",
          "Even",
          "Always 3"
        ],
        "correct": 0,
        "why": "Two odds pair; one leftover remains."
      }
    ],
    "halfTerm": "Term 1A",
    "termUnit": "t1am3",
    "challenge": "Decide always, sometimes or never: the sum of two even numbers is a multiple of four. Give examples and a counterexample.",
    "model": "Sometimes: 2+6=8, but 2+4=6.",
    "extension": "Explain using pairs why an odd number plus an odd number plus an even number is always even.",
    "extensionModel": "Each odd has one leftover; the two leftovers make a pair; even group has only pairs."
  }
];
const T1A_ASSESSMENTS=[
  {
    "unit": "t1am1",
    "title": "Numbers and the number system",
    "task": "Explain how to continue −12, −8, −4, 0 and how 3,205 changes when multiplied by 100.",
    "guide": "Add 4: 4, 8, 12. 3,205 × 100 = 320,500; digits move two columns towards greater value.",
    "qs": [
      {
        "q": "Next: −7, −4, −1, 2",
        "a": [
          "5",
          "4",
          "−2"
        ],
        "correct": 0,
        "why": "Add three."
      },
      {
        "q": "Rule: 56, 47, 38, 29",
        "a": [
          "Subtract 8",
          "Subtract 9",
          "Add 9"
        ],
        "correct": 1,
        "why": "Difference −9."
      },
      {
        "q": "Which is non-linear?",
        "a": [
          "8, 12, 16, 20",
          "20, 17, 14, 11",
          "1, 4, 9, 16"
        ],
        "correct": 2,
        "why": "Differences change."
      },
      {
        "q": "Next square after 36?",
        "a": [
          "49",
          "42",
          "48"
        ],
        "correct": 0,
        "why": "7 × 7."
      },
      {
        "q": "−6°C rises 8°C.",
        "a": [
          "14°C",
          "2°C",
          "−14°C"
        ],
        "correct": 1,
        "why": "−6 + 8."
      },
      {
        "q": "Which is greatest?",
        "a": [
          "−6",
          "−9",
          "−1"
        ],
        "correct": 2,
        "why": "Nearest zero."
      },
      {
        "q": "Value of 6 in 264,105?",
        "a": [
          "60,000",
          "6,000",
          "600"
        ],
        "correct": 0,
        "why": "Ten thousands."
      },
      {
        "q": "700,000 + 3,000 + 20",
        "a": [
          "703,200",
          "703,020",
          "730,020"
        ],
        "correct": 1,
        "why": "Place digits correctly."
      },
      {
        "q": "706 × 100",
        "a": [
          "7,060",
          "706,000",
          "70,600"
        ],
        "correct": 2,
        "why": "Multiply by one hundred."
      },
      {
        "q": "45,800 ÷ 100",
        "a": [
          "458",
          "4,580",
          "45"
        ],
        "correct": 0,
        "why": "Divide by one hundred."
      }
    ]
  },
  {
    "unit": "t1am2",
    "title": "Time and timetables",
    "task": "A bus leaves 14:35 and arrives 16:10. Draw a timeline, calculate the duration and write both times in 12-hour notation.",
    "guide": "95 minutes (1 h 35 min); 2:35 pm and 4:10 pm.",
    "qs": [
      {
        "q": "Seconds in 5 minutes?",
        "a": [
          "300",
          "500",
          "250"
        ],
        "correct": 0,
        "why": "5 × 60."
      },
      {
        "q": "2 h 25 min equals?",
        "a": [
          "225 min",
          "145 min",
          "125 min"
        ],
        "correct": 1,
        "why": "120 + 25."
      },
      {
        "q": "Days in 4 weeks?",
        "a": [
          "24",
          "40",
          "28"
        ],
        "correct": 2,
        "why": "4 × 7."
      },
      {
        "q": "09:45 is?",
        "a": [
          "Quarter to ten",
          "Quarter past nine",
          "Half past nine"
        ],
        "correct": 0,
        "why": "15 minutes before ten."
      },
      {
        "q": "4:20 pm in 24-hour time?",
        "a": [
          "14:20",
          "16:20",
          "04:20"
        ],
        "correct": 1,
        "why": "4 + 12."
      },
      {
        "q": "21:05 in 12-hour time?",
        "a": [
          "11:05 pm",
          "9:05 am",
          "9:05 pm"
        ],
        "correct": 2,
        "why": "21 − 12."
      },
      {
        "q": "07:35 to 08:05?",
        "a": [
          "30 min",
          "70 min",
          "20 min"
        ],
        "correct": 0,
        "why": "25 + 5."
      },
      {
        "q": "Start 11:50; lasts 45 min. Finish?",
        "a": [
          "11:95",
          "12:35",
          "12:45"
        ],
        "correct": 1,
        "why": "10 + 35."
      },
      {
        "q": "Stops 08:10, 08:40, 09:05. First interval?",
        "a": [
          "25 min",
          "55 min",
          "30 min"
        ],
        "correct": 2,
        "why": "08:40 − 08:10."
      },
      {
        "q": "Finish 15:20; duration 35 min. Start?",
        "a": [
          "14:45",
          "14:55",
          "15:55"
        ],
        "correct": 0,
        "why": "Count back 35."
      }
    ]
  },
  {
    "unit": "t1am3",
    "title": "Addition and subtraction of whole numbers",
    "task": "A hall has 2,895 seats. Add 1,276 temporary seats, then remove 498. Estimate, calculate and explain whether the result is odd or even.",
    "guide": "Estimate 2,900 + 1,300 − 500 = 3,700. Exact 3,673; odd because the ones digit is 3.",
    "qs": [
      {
        "q": "□ + 67 = 142",
        "a": [
          "75",
          "209",
          "85"
        ],
        "correct": 0,
        "why": "142 − 67."
      },
      {
        "q": "300 − □ = 187",
        "a": [
          "123",
          "113",
          "487"
        ],
        "correct": 1,
        "why": "300 − 187."
      },
      {
        "q": "95 □ 38 = 57",
        "a": [
          "+",
          "×",
          "−"
        ],
        "correct": 2,
        "why": "95 − 38."
      },
      {
        "q": "4,582 + 2,739",
        "a": [
          "7,321",
          "7,211",
          "6,321"
        ],
        "correct": 0,
        "why": "Regroup."
      },
      {
        "q": "7,000 − 2,684",
        "a": [
          "5,316",
          "4,316",
          "4,426"
        ],
        "correct": 1,
        "why": "Exchange across zeros."
      },
      {
        "q": "Estimate 597 + 398 to nearest hundred.",
        "a": [
          "900",
          "1,100",
          "1,000"
        ],
        "correct": 2,
        "why": "600 + 400."
      },
      {
        "q": "1,000 − 398",
        "a": [
          "602",
          "598",
          "702"
        ],
        "correct": 0,
        "why": "1,000 − 400 + 2."
      },
      {
        "q": "Which checks 415 + 286 = 701?",
        "a": [
          "415 − 286 = 701",
          "701 − 286 = 415",
          "701 + 286 = 415"
        ],
        "correct": 1,
        "why": "Use the inverse."
      },
      {
        "q": "Odd + even is always?",
        "a": [
          "Even",
          "Zero",
          "Odd"
        ],
        "correct": 2,
        "why": "One leftover."
      },
      {
        "q": "Counterexample to odd + odd being odd?",
        "a": [
          "5 + 7 = 12",
          "4 + 6 = 10",
          "4 + 3 = 7"
        ],
        "correct": 0,
        "why": "Two odd numbers sum to an even number."
      }
    ]
  },
  {
    "unit": "t1ae1",
    "title": "Our community",
    "task": "Write a leaflet for an imaginary community reading day. Include title, date, time, location, purpose, invitation and a sentence using enjoy + -ing.",
    "guide": "Check heading, all event details, inviting language, correct verb pattern and punctuation. No personal details needed.",
    "qs": [
      {
        "q": "Which is respectful?",
        "a": [
          "Families can be different and special.",
          "All families must be alike.",
          "Only one family matters."
        ],
        "correct": 0,
        "why": "Respect differences."
      },
      {
        "q": "Noor enjoys __ stories.",
        "a": [
          "read",
          "reading",
          "to reading"
        ],
        "correct": 1,
        "why": "Enjoy + -ing."
      },
      {
        "q": "Noor wants __ others.",
        "a": [
          "helping to",
          "help to",
          "to help"
        ],
        "correct": 2,
        "why": "Want + to-infinitive."
      },
      {
        "q": "Kai practised daily even when tired. Which quality?",
        "a": [
          "Perseverance",
          "Carelessness",
          "Dishonesty"
        ],
        "correct": 0,
        "why": "Kai kept trying."
      },
      {
        "q": "Which is open?",
        "a": [
          "Is it a pen?",
          "How do you help the school?",
          "Are you here?"
        ],
        "correct": 1,
        "why": "How invites detail."
      },
      {
        "q": "Which is correctly punctuated?",
        "a": [
          "why do you enjoy your job.",
          "Why do you enjoy your job.",
          "Why do you enjoy your job?"
        ],
        "correct": 2,
        "why": "Use a question mark."
      },
      {
        "q": "Which is a location?",
        "a": [
          "In the school hall",
          "At 10 am",
          "On Friday"
        ],
        "correct": 0,
        "why": "Location is where."
      },
      {
        "q": "Jo grinned and waved. How might Jo feel?",
        "a": [
          "Asleep",
          "Happy",
          "Furious"
        ],
        "correct": 1,
        "why": "Grinning is evidence."
      },
      {
        "q": "Which supports the inference?",
        "a": [
          "Jo has a name.",
          "The text has a full stop.",
          "Jo grinned and waved."
        ],
        "correct": 2,
        "why": "Actions provide evidence."
      },
      {
        "q": "Which is a good project conclusion?",
        "a": [
          "Their kindness helps our community.",
          "Next I have a pencil.",
          "The bus is blue."
        ],
        "correct": 0,
        "why": "Summarise the main idea."
      }
    ]
  },
  {
    "unit": "t1aep",
    "title": "Persuasive writing",
    "task": "Write a persuasive letter to an imaginary school leader requesting a quiet reading space. Give two developed reasons, an example and a respectful ending.",
    "guide": "Review purpose and audience, two relevant reasons, supporting example, paragraphs and respectful closing.",
    "qs": [
      {
        "q": "Main purpose of persuasion?",
        "a": [
          "Convince a reader",
          "Describe a recipe only",
          "Hide an opinion"
        ],
        "correct": 0,
        "why": "Persuasion seeks action or agreement."
      },
      {
        "q": "Which is a viewpoint?",
        "a": [
          "The door is open.",
          "I believe a quiet space would help pupils.",
          "There are seven days in a week."
        ],
        "correct": 1,
        "why": "Expresses a position."
      },
      {
        "q": "Which supports a quiet space?",
        "a": [
          "The road has cars.",
          "The sky is cloudy.",
          "Pupils could concentrate on books."
        ],
        "correct": 2,
        "why": "Relevant reason."
      },
      {
        "q": "Which is rhetorical?",
        "a": [
          "Wouldn’t a peaceful reading area benefit us?",
          "What is the exact time?",
          "What is 7 + 8?"
        ],
        "correct": 0,
        "why": "Invites reflection."
      },
      {
        "q": "Which modal expresses possibility?",
        "a": [
          "pencil",
          "might",
          "garden"
        ],
        "correct": 1,
        "why": "Might expresses possibility."
      },
      {
        "q": "Which adds another argument?",
        "a": [
          "Underneath",
          "Last Tuesday",
          "Moreover"
        ],
        "correct": 2,
        "why": "Adds a point."
      },
      {
        "q": "Which is suitable evidence?",
        "a": [
          "A genuine pupil survey",
          "A made-up claim",
          "A random guess"
        ],
        "correct": 0,
        "why": "Be truthful."
      },
      {
        "q": "Which acknowledges a concern?",
        "a": [
          "No one has any concerns.",
          "Although space is limited, we could use a spare corner.",
          "Everyone must agree."
        ],
        "correct": 1,
        "why": "Respond to a possible objection."
      },
      {
        "q": "Which is a respectful call to action?",
        "a": [
          "Agree immediately!",
          "Ignore this letter.",
          "Please consider our proposal."
        ],
        "correct": 2,
        "why": "Polite request."
      },
      {
        "q": "Best order?",
        "a": [
          "Opening request, reasons, polite ending",
          "Ending, greeting, random reasons",
          "Reasons without a request"
        ],
        "correct": 0,
        "why": "Logical structure."
      }
    ]
  }
];
function t1aResourceBase(id,g,title,description,type){
 return {id,subject:g.s,term:"Term 1A",halfTerm:"Term 1A",topic:g.title,collection:g.title,title,description,objective:description,type,level:"All learners",minutes:20,equipment:"Pencil and paper.",parentTip:"Try independently, then check the separate answer guidance. Accept equivalent reasoning or writing.",updated:"2026-12-16",premium:true,provisional:false,curriculum:{status:"unit-linked",unit:g.title,aim:description,lessons:g.lessons.slice(),note:"Original supplementary learning aligned to the teacher-confirmed Term 1A plan; not official Cambridge material."}};
}
function t1aQuestionText(q){return q.q+" ("+q.a.join(" / ")+")";}
function t1aAnswer(q){return q.a[q.correct]+". "+q.why;}
function t1aAddResources(catalog){
 for(const g of T1A_UNITS){
  const lessons=g.lessons.map(id=>T1A_LESSONS.find(u=>u.id===id)),guideId="guide-"+g.id;
  const guidePages=lessons.map(u=>({kind:"guide",label:u.title,intro:"Read the key idea and worked example. Cover them and explain the skill.",blocks:[{label:"KEY IDEA",text:u.lesson,tone:"tint"},{label:"WORKED EXAMPLE",text:u.example,tone:"plain"}],items:[[t1aQuestionText(u.qs[0]),2]]}));
  catalog.push({...t1aResourceBase(guideId,g,g.title+" · knowledge organiser","Recall key ideas and worked examples for the unit.","Knowledge organiser"),pages:guidePages,answers:lessons.map(u=>["1. "+t1aAnswer(u.qs[0])])});
  for(const u of lessons){
   const pages=[
    {label:"Green · Recall",pathway:"Green",intro:"Read the model and answer the questions.",coach:u.example,items:u.qs.slice(0,4).map(q=>[t1aQuestionText(q),1])},
    {label:"Blue · Apply",pathway:"Blue",intro:"Choose the best answers. Show working or evidence where appropriate.",items:u.qs.slice(4).map(q=>[t1aQuestionText(q),1])},
    {label:"Red · Reason and explain",pathway:"Red",intro:"Work independently before checking the models.",items:[[u.challenge,5],[u.extension,6]]}
   ];
   catalog.push({...t1aResourceBase("pack-"+u.id,g,u.title+" · practice",u.goal,"Worksheet pack"),level:"Green / blue / red",guideId,designVersion:3,pages,answers:[u.qs.slice(0,4).map((q,i)=>(i+1)+". "+t1aAnswer(q)),u.qs.slice(4).map((q,i)=>(i+1)+". "+t1aAnswer(q)),["1. "+u.model,"2. "+u.extensionModel]],curriculum:{...t1aResourceBase("",g,"",u.goal,"").curriculum,lessons:[u.id]}});
  }
  const a=T1A_ASSESSMENTS.find(x=>x.unit===g.id);
  const pages=[0,5].map((n,i)=>({label:"Section "+String.fromCharCode(65+i)+" · Independent check",intro:"Choose one answer for each question. Use paper for working.",items:a.qs.slice(n,n+5).map(q=>[t1aQuestionText(q),2,1]),objectives:a.qs.slice(n,n+5).map(q=>q.q)}));
  pages.push({label:"Section C · Written response",intro:"Optional response for discussion or teacher review; not included in the 10-mark score.",items:[[a.task,10,0]],objectives:["Independent application"]});
  pages.push({kind:"feedback",label:"After marking · my next steps",intro:"Review after marking; this page is unscored.",items:[],objectives:[],feedback:[{guideId,title:g.title+" · knowledge organiser",action:"Revisit the worked examples and practise the skill you found difficult.",marks:10,refs:["A1","A2","A3","A4","A5","B1","B2","B3","B4","B5","C1"]}]});
  catalog.push({...t1aResourceBase("assessment-"+g.id,g,g.title+" · end-of-unit check","Independent 10-mark practice assessment and optional written response.","Assessment"),level:"Independent",assessmentKind:"End-of-unit assessment",marks:10,feedbackVersion:1,guideId,pages,answers:[...([0,5].map(n=>a.qs.slice(n,n+5).map((q,i)=>(i+1)+". [1 mark] "+t1aAnswer(q)))),["1. [Unscored] "+a.guide],[]]});
 }
}
t1aAddResources(RESOURCE_CATALOG);
