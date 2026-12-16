"use strict";
// Original Stage 4 supplementary Science: 30 lessons, three units and printable resources.
const SCIENCE_UNITS=[
  {
    "id": "sc1",
    "term": "Term 1A",
    "title": "Skeletons and movement",
    "number": 1,
    "hours": "10 supplementary lessons",
    "s": "Science",
    "lessons": [
      "science1-1",
      "science1-2",
      "science1-3",
      "science1-4",
      "science1-5",
      "science1-6",
      "science1-7",
      "science1-8",
      "science1-9",
      "science1-10"
    ]
  },
  {
    "id": "sc2",
    "term": "Term 1B",
    "title": "Energy",
    "number": 2,
    "hours": "10 supplementary lessons",
    "s": "Science",
    "lessons": [
      "science2-1",
      "science2-2",
      "science2-3",
      "science2-4",
      "science2-5",
      "science2-6",
      "science2-7",
      "science2-8",
      "science2-9",
      "science2-10"
    ]
  },
  {
    "id": "s3",
    "term": "Term 2A",
    "title": "Materials",
    "number": 3,
    "hours": "10 supplementary lessons covering confirmed sections 3.1–3.3",
    "s": "Science",
    "lessons": [
      "science3-1",
      "science3-2",
      "science3-3",
      "science3-4",
      "science3-5",
      "science3-6",
      "science3-7",
      "science3-8",
      "science3-9",
      "science3-10"
    ]
  }
];
const SCIENCE_LESSONS=[
  {
    "id": "science1-1",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "What is a skeleton?",
    "goal": "Describe the skeleton as a framework of bones.",
    "lesson": "Bones form a framework inside the human body. They support its shape and help it move.",
    "example": "A person can stand upright because their skeleton supports the body.",
    "scene": "skeleton",
    "qs": [
      {
        "q": "Which material forms most of the human skeleton?",
        "a": [
          "Bone",
          "Skin",
          "Hair"
        ],
        "correct": 0,
        "why": "Bones form a framework inside the human body. They support its shape and help it move."
      },
      {
        "q": "Where is the skeleton?",
        "a": [
          "Outside the clothes",
          "Inside the body",
          "Only in the head"
        ],
        "correct": 1,
        "why": "Bones form a framework inside the human body. They support its shape and help it move."
      },
      {
        "q": "What does the skeleton help maintain?",
        "a": [
          "Hair colour",
          "Body temperature alone",
          "Body shape"
        ],
        "correct": 2,
        "why": "Bones form a framework inside the human body. They support its shape and help it move."
      }
    ],
    "challenge": "Draw a stick person and mark where you think bones are.",
    "model": "Show the skull, trunk and limb bones.",
    "extension": "Explain why a body needs a supporting framework.",
    "extensionModel": "Bones provide a firm structure and support the body's shape.",
    "investigation": "Observe a hand and gently feel the bones beneath the skin. Draw what you notice.",
    "assessmentQuestion": {
      "q": "Which structure supports the trunk?",
      "a": [
        "Hair",
        "Spine",
        "Fingernails"
      ],
      "correct": 1,
      "why": "Bones form a framework inside the human body. They support its shape and help it move."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Draw a stick person and mark where you think bones are.",
        "Show the skull, trunk and limb bones."
      ],
      [
        "Explain why a body needs a supporting framework.",
        "Bones provide a firm structure and support the body's shape."
      ]
    ]
  },
  {
    "id": "science1-2",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Naming the bones",
    "goal": "Locate and name the skull, ribs, spine, humerus, pelvis and femur.",
    "lesson": "Bones have different names and locations. The femur is the thigh bone; the humerus is the upper arm bone.",
    "example": "The rib cage surrounds the chest and the pelvis sits below the spine.",
    "scene": "skeleton",
    "qs": [
      {
        "q": "Which bone is in the thigh?",
        "a": [
          "Humerus",
          "Femur",
          "Skull"
        ],
        "correct": 1,
        "why": "Bones have different names and locations. The femur is the thigh bone; the humerus is the upper arm bone."
      },
      {
        "q": "Where is the humerus?",
        "a": [
          "Lower leg",
          "Chest",
          "Upper arm"
        ],
        "correct": 2,
        "why": "Bones have different names and locations. The femur is the thigh bone; the humerus is the upper arm bone."
      },
      {
        "q": "Which structure surrounds the chest?",
        "a": [
          "Rib cage",
          "Pelvis",
          "Skull"
        ],
        "correct": 0,
        "why": "Bones have different names and locations. The femur is the thigh bone; the humerus is the upper arm bone."
      }
    ],
    "challenge": "Draw and label the six named bones or structures.",
    "model": "Skull, ribs, spine, humerus, pelvis and femur in appropriate places.",
    "extension": "Compare the position of the humerus and femur in the body.",
    "extensionModel": "The humerus is in the upper arm; the femur is in the thigh.",
    "investigation": "Use a paper skeleton and point to each named bone; ask a partner to check.",
    "assessmentQuestion": {
      "q": "Which bone is found above the elbow?",
      "a": [
        "Femur",
        "Pelvis",
        "Humerus"
      ],
      "correct": 2,
      "why": "Bones have different names and locations. The femur is the thigh bone; the humerus is the upper arm bone."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Draw and label the six named bones or structures.",
        "Skull, ribs, spine, humerus, pelvis and femur in appropriate places."
      ],
      [
        "Compare the position of the humerus and femur in the body.",
        "The humerus is in the upper arm; the femur is in the thigh."
      ]
    ]
  },
  {
    "id": "science1-3",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Support and protection",
    "goal": "Explain how bones support the body and protect organs.",
    "lesson": "The skull protects the brain, and ribs help protect the heart and lungs. The spine supports the body and protects the spinal cord.",
    "example": "A helmet adds an extra protective layer outside the skull.",
    "scene": "protect",
    "qs": [
      {
        "q": "What protects the brain?",
        "a": [
          "Femur",
          "Pelvis",
          "Skull"
        ],
        "correct": 2,
        "why": "The skull protects the brain, and ribs help protect the heart and lungs. The spine supports the body and protects the spinal cord."
      },
      {
        "q": "What do ribs help protect?",
        "a": [
          "Heart and lungs",
          "Hair and nails",
          "Eyes only"
        ],
        "correct": 0,
        "why": "The skull protects the brain, and ribs help protect the heart and lungs. The spine supports the body and protects the spinal cord."
      },
      {
        "q": "What does the spine help protect?",
        "a": [
          "Stomach only",
          "Spinal cord",
          "Fingers"
        ],
        "correct": 1,
        "why": "The skull protects the brain, and ribs help protect the heart and lungs. The spine supports the body and protects the spinal cord."
      }
    ],
    "challenge": "Write two sentences linking bones to organs they protect.",
    "model": "The skull protects the brain. The ribs protect the heart and lungs.",
    "extension": "Explain how the shape of a rib cage helps protect the organs inside.",
    "extensionModel": "Curved ribs surround organs, providing a protective framework.",
    "investigation": "Build a paper cage around a soft ball; discuss how the model differs from real ribs.",
    "assessmentQuestion": {
      "q": "Which organ is protected by the skull?",
      "a": [
        "Brain",
        "Lung",
        "Heart"
      ],
      "correct": 0,
      "why": "The skull protects the brain, and ribs help protect the heart and lungs. The spine supports the body and protects the spinal cord."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Write two sentences linking bones to organs they protect.",
        "The skull protects the brain. The ribs protect the heart and lungs."
      ],
      [
        "Explain how the shape of a rib cage helps protect the organs inside.",
        "Curved ribs surround organs, providing a protective framework."
      ]
    ]
  },
  {
    "id": "science1-4",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Joints and movement",
    "goal": "Identify joints and compare their ranges of movement.",
    "lesson": "Joints are places where bones meet. Hinge joints such as the elbow bend and straighten; ball-and-socket joints such as the shoulder move in more directions.",
    "example": "An elbow can bend like a hinge, while a shoulder allows the arm to circle.",
    "scene": "joint",
    "qs": [
      {
        "q": "Where do bones meet?",
        "a": [
          "Joint",
          "Muscle fibre",
          "Skin pore"
        ],
        "correct": 0,
        "why": "Joints are places where bones meet. Hinge joints such as the elbow bend and straighten; ball-and-socket joints such as the shoulder move in more directions."
      },
      {
        "q": "Which is a hinge joint?",
        "a": [
          "Shoulder",
          "Elbow",
          "Hip"
        ],
        "correct": 1,
        "why": "Joints are places where bones meet. Hinge joints such as the elbow bend and straighten; ball-and-socket joints such as the shoulder move in more directions."
      },
      {
        "q": "Which joint moves in more directions?",
        "a": [
          "Elbow",
          "Finger hinge",
          "Shoulder"
        ],
        "correct": 2,
        "why": "Joints are places where bones meet. Hinge joints such as the elbow bend and straighten; ball-and-socket joints such as the shoulder move in more directions."
      }
    ],
    "challenge": "Describe and draw the movement of an elbow and a shoulder.",
    "model": "Elbow bends and straightens; shoulder moves in several directions.",
    "extension": "Why would a rigid arm with no joints be less useful?",
    "extensionModel": "It could not bend at the elbow to bring objects towards the body.",
    "investigation": "Gently compare your own elbow and shoulder movements without forcing either joint.",
    "assessmentQuestion": {
      "q": "Which joint allows a thigh to move in several directions?",
      "a": [
        "Knee hinge",
        "Hip",
        "Finger hinge"
      ],
      "correct": 1,
      "why": "Joints are places where bones meet. Hinge joints such as the elbow bend and straighten; ball-and-socket joints such as the shoulder move in more directions."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Describe and draw the movement of an elbow and a shoulder.",
        "Elbow bends and straightens; shoulder moves in several directions."
      ],
      [
        "Why would a rigid arm with no joints be less useful?",
        "It could not bend at the elbow to bring objects towards the body."
      ]
    ]
  },
  {
    "id": "science1-5",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Muscles work in pairs",
    "goal": "Explain how muscles pull bones to move a joint.",
    "lesson": "Muscles contract and pull; they cannot actively push. At the elbow, biceps and triceps work in opposite ways to bend and straighten the arm.",
    "example": "When the biceps contracts to bend the elbow, the triceps relaxes.",
    "scene": "muscle",
    "qs": [
      {
        "q": "What happens when a muscle contracts?",
        "a": [
          "It pushes actively",
          "It pulls",
          "It becomes a bone"
        ],
        "correct": 1,
        "why": "Muscles contract and pull; they cannot actively push. At the elbow, biceps and triceps work in opposite ways to bend and straighten the arm."
      },
      {
        "q": "Which muscle contracts to bend the elbow?",
        "a": [
          "Triceps",
          "Rib",
          "Biceps"
        ],
        "correct": 2,
        "why": "Muscles contract and pull; they cannot actively push. At the elbow, biceps and triceps work in opposite ways to bend and straighten the arm."
      },
      {
        "q": "Why are opposing muscles useful?",
        "a": [
          "They move a joint in opposite directions",
          "They turn into cartilage",
          "They stop all motion"
        ],
        "correct": 0,
        "why": "Muscles contract and pull; they cannot actively push. At the elbow, biceps and triceps work in opposite ways to bend and straighten the arm."
      }
    ],
    "challenge": "Draw a bent arm and label the biceps and triceps.",
    "model": "Biceps at the front of upper arm; triceps at the back.",
    "extension": "Explain what happens when the elbow straightens.",
    "extensionModel": "Triceps contracts, biceps relaxes, and the forearm straightens.",
    "investigation": "Use two loose elastic bands and cardboard to model opposing pulls; do not stretch bands towards faces.",
    "assessmentQuestion": {
      "q": "When the triceps contracts at the elbow, which movement can occur?",
      "a": [
        "Finger growth",
        "Skull rotation",
        "Straightening"
      ],
      "correct": 2,
      "why": "Muscles contract and pull; they cannot actively push. At the elbow, biceps and triceps work in opposite ways to bend and straighten the arm."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Draw a bent arm and label the biceps and triceps.",
        "Biceps at the front of upper arm; triceps at the back."
      ],
      [
        "Explain what happens when the elbow straightens.",
        "Triceps contracts, biceps relaxes, and the forearm straightens."
      ]
    ]
  },
  {
    "id": "science1-6",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Modelling movement",
    "goal": "Build and evaluate a model of a moving joint.",
    "lesson": "A model represents selected parts of a real system. Card strips can represent bones, a paper fastener a joint, and string a muscle pulling.",
    "example": "Pulling a string attached to a hinged card can make the card bend.",
    "scene": "joint",
    "qs": [
      {
        "q": "What could a paper fastener represent?",
        "a": [
          "Brain",
          "Lung",
          "Joint"
        ],
        "correct": 2,
        "why": "A model represents selected parts of a real system. Card strips can represent bones, a paper fastener a joint, and string a muscle pulling."
      },
      {
        "q": "What can string represent in this model?",
        "a": [
          "A pulling muscle",
          "A rigid bone",
          "Skin"
        ],
        "correct": 0,
        "why": "A model represents selected parts of a real system. Card strips can represent bones, a paper fastener a joint, and string a muscle pulling."
      },
      {
        "q": "What is a limitation of the model?",
        "a": [
          "It is identical to a real body",
          "It does not show every real body part",
          "It proves bones are paper"
        ],
        "correct": 1,
        "why": "A model represents selected parts of a real system. Card strips can represent bones, a paper fastener a joint, and string a muscle pulling."
      }
    ],
    "challenge": "Label the parts of a cardboard arm model.",
    "model": "Card strips = bones; fastener = joint; string = muscle pull.",
    "extension": "Describe one strength and one limitation of your model.",
    "extensionModel": "It shows bending and pulling; it lacks real tissues and detailed joint structure.",
    "investigation": "With adult help, assemble a card hinge and pull string to move it. Use blunt tools.",
    "assessmentQuestion": {
      "q": "What should you do if a model does not behave like the real joint?",
      "a": [
        "Describe its limitation",
        "Hide the result",
        "Claim it is perfect"
      ],
      "correct": 0,
      "why": "A model represents selected parts of a real system. Card strips can represent bones, a paper fastener a joint, and string a muscle pulling."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Label the parts of a cardboard arm model.",
        "Card strips = bones; fastener = joint; string = muscle pull."
      ],
      [
        "Describe one strength and one limitation of your model.",
        "It shows bending and pulling; it lacks real tissues and detailed joint structure."
      ]
    ]
  },
  {
    "id": "science1-7",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Vertebrates and invertebrates",
    "goal": "Classify animals by whether they have a backbone.",
    "lesson": "Vertebrates have a backbone. Invertebrates do not; some have hard external skeletons and some have soft bodies.",
    "example": "A fish and a frog are vertebrates; a beetle and an earthworm are invertebrates.",
    "scene": "classify",
    "qs": [
      {
        "q": "Which animal has a backbone?",
        "a": [
          "Frog",
          "Beetle",
          "Earthworm"
        ],
        "correct": 0,
        "why": "Vertebrates have a backbone. Invertebrates do not; some have hard external skeletons and some have soft bodies."
      },
      {
        "q": "Which is an invertebrate?",
        "a": [
          "Bird",
          "Snail",
          "Fish"
        ],
        "correct": 1,
        "why": "Vertebrates have a backbone. Invertebrates do not; some have hard external skeletons and some have soft bodies."
      },
      {
        "q": "What defines a vertebrate?",
        "a": [
          "Four legs",
          "A hard shell",
          "A backbone"
        ],
        "correct": 2,
        "why": "Vertebrates have a backbone. Invertebrates do not; some have hard external skeletons and some have soft bodies."
      }
    ],
    "challenge": "Sort fish, snake, butterfly and octopus into two groups.",
    "model": "Vertebrates: fish and snake. Invertebrates: butterfly and octopus.",
    "extension": "Explain why a shell does not prove an animal is a vertebrate.",
    "extensionModel": "A shell is not a backbone; snails have shells but no backbone.",
    "investigation": "Make a two-column classification table using six familiar animals.",
    "assessmentQuestion": {
      "q": "Which pair contains only vertebrates?",
      "a": [
        "Snail and crab",
        "Bird and lizard",
        "Worm and butterfly"
      ],
      "correct": 1,
      "why": "Vertebrates have a backbone. Invertebrates do not; some have hard external skeletons and some have soft bodies."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Sort fish, snake, butterfly and octopus into two groups.",
        "Vertebrates: fish and snake. Invertebrates: butterfly and octopus."
      ],
      [
        "Explain why a shell does not prove an animal is a vertebrate.",
        "A shell is not a backbone; snails have shells but no backbone."
      ]
    ]
  },
  {
    "id": "science1-8",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Animal skeletons",
    "goal": "Compare internal and external support structures.",
    "lesson": "An endoskeleton is inside the body. An exoskeleton is a hard external support structure, found in animals such as insects and crabs.",
    "example": "A fish has an internal backbone; a crab has a protective exoskeleton.",
    "scene": "classify",
    "qs": [
      {
        "q": "Which has an exoskeleton?",
        "a": [
          "Cat",
          "Crab",
          "Fish"
        ],
        "correct": 1,
        "why": "An endoskeleton is inside the body. An exoskeleton is a hard external support structure, found in animals such as insects and crabs."
      },
      {
        "q": "Where is an endoskeleton?",
        "a": [
          "Only on the skin",
          "Outside the body",
          "Inside the body"
        ],
        "correct": 2,
        "why": "An endoskeleton is inside the body. An exoskeleton is a hard external support structure, found in animals such as insects and crabs."
      },
      {
        "q": "What can both types help provide?",
        "a": [
          "Support and protection",
          "Photosynthesis",
          "Sound only"
        ],
        "correct": 0,
        "why": "An endoskeleton is inside the body. An exoskeleton is a hard external support structure, found in animals such as insects and crabs."
      }
    ],
    "challenge": "Draw a fish and crab; label the type of skeleton.",
    "model": "Fish: endoskeleton; crab: exoskeleton.",
    "extension": "Compare one similarity and one difference between their skeletons.",
    "extensionModel": "Both support and protect; one is internal and the other external.",
    "investigation": "Compare pictures of a crab, fish and beetle; record structures without handling animals.",
    "assessmentQuestion": {
      "q": "What is the external hard covering of many insects called?",
      "a": [
        "Backbone",
        "Humerus",
        "Exoskeleton"
      ],
      "correct": 2,
      "why": "An endoskeleton is inside the body. An exoskeleton is a hard external support structure, found in animals such as insects and crabs."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Draw a fish and crab; label the type of skeleton.",
        "Fish: endoskeleton; crab: exoskeleton."
      ],
      [
        "Compare one similarity and one difference between their skeletons.",
        "Both support and protect; one is internal and the other external."
      ]
    ]
  },
  {
    "id": "science1-9",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Medicines and health",
    "goal": "Describe safe use of medicines and healthy choices.",
    "lesson": "Medicines can help prevent or treat some illnesses. Children should only take medicines with guidance from a trusted adult and appropriate medical instructions.",
    "example": "A prescribed medicine should be used exactly as directed, not shared with friends.",
    "scene": "health",
    "qs": [
      {
        "q": "Who should guide a child taking medicine?",
        "a": [
          "Another child",
          "Nobody",
          "Trusted adult following medical instructions"
        ],
        "correct": 2,
        "why": "Medicines can help prevent or treat some illnesses. Children should only take medicines with guidance from a trusted adult and appropriate medical instructions."
      },
      {
        "q": "Should you share prescribed medicine?",
        "a": [
          "No",
          "Always",
          "If it looks similar"
        ],
        "correct": 0,
        "why": "Medicines can help prevent or treat some illnesses. Children should only take medicines with guidance from a trusted adult and appropriate medical instructions."
      },
      {
        "q": "What is another healthy habit?",
        "a": [
          "Skipping sleep",
          "Regular handwashing",
          "Sharing medication"
        ],
        "correct": 1,
        "why": "Medicines can help prevent or treat some illnesses. Children should only take medicines with guidance from a trusted adult and appropriate medical instructions."
      }
    ],
    "challenge": "Write three medicine safety rules.",
    "model": "Follow instructions; ask a trusted adult; never share medicine.",
    "extension": "Explain why two people with similar symptoms may need different treatment.",
    "extensionModel": "Different causes, health needs or doses may require different medical advice.",
    "investigation": "Design a medicine safety poster; do not handle any medicine.",
    "assessmentQuestion": {
      "q": "What should you do if you find an unknown tablet?",
      "a": [
        "Tell a trusted adult",
        "Taste it",
        "Give it to a friend"
      ],
      "correct": 0,
      "why": "Medicines can help prevent or treat some illnesses. Children should only take medicines with guidance from a trusted adult and appropriate medical instructions."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Write three medicine safety rules.",
        "Follow instructions; ask a trusted adult; never share medicine."
      ],
      [
        "Explain why two people with similar symptoms may need different treatment.",
        "Different causes, health needs or doses may require different medical advice."
      ]
    ]
  },
  {
    "id": "science1-10",
    "s": "Science",
    "topic": "Skeletons and movement",
    "title": "Infectious diseases",
    "goal": "Explain how some infectious diseases spread and can be prevented.",
    "lesson": "Some diseases are caused by pathogens that can spread between people. Handwashing, covering coughs and appropriate vaccination can reduce certain infections.",
    "example": "Washing hands with soap helps remove germs that might spread by touch.",
    "scene": "health",
    "qs": [
      {
        "q": "What can cause an infectious disease?",
        "a": [
          "Pathogen",
          "Broken pencil",
          "A shadow"
        ],
        "correct": 0,
        "why": "Some diseases are caused by pathogens that can spread between people. Handwashing, covering coughs and appropriate vaccination can reduce certain infections."
      },
      {
        "q": "Which helps reduce spread by touch?",
        "a": [
          "Sharing tissues",
          "Handwashing with soap",
          "Touching faces"
        ],
        "correct": 1,
        "why": "Some diseases are caused by pathogens that can spread between people. Handwashing, covering coughs and appropriate vaccination can reduce certain infections."
      },
      {
        "q": "Which action helps reduce spread from coughs?",
        "a": [
          "Coughing on hands then touching objects",
          "Sharing cups",
          "Covering with elbow or tissue"
        ],
        "correct": 2,
        "why": "Some diseases are caused by pathogens that can spread between people. Handwashing, covering coughs and appropriate vaccination can reduce certain infections."
      }
    ],
    "challenge": "Explain two ways to reduce the spread of some infections.",
    "model": "Wash hands with soap and cover coughs; these reduce transfer.",
    "extension": "Why is a glitter model of germs not exactly like a real infection?",
    "extensionModel": "Glitter shows transfer, but cannot reproduce or cause infection.",
    "investigation": "Use washable coloured paper dots as pretend germs transferred between paper hands. No real microbes.",
    "assessmentQuestion": {
      "q": "Which is a sensible way to reduce infection spread?",
      "a": [
        "Share used tissues",
        "Use a tissue and wash hands",
        "Ignore handwashing"
      ],
      "correct": 1,
      "why": "Some diseases are caused by pathogens that can spread between people. Handwashing, covering coughs and appropriate vaccination can reduce certain infections."
    },
    "term": "Term 1A",
    "termUnit": "sc1",
    "writtenPractice": [
      [
        "Explain two ways to reduce the spread of some infections.",
        "Wash hands with soap and cover coughs; these reduce transfer."
      ],
      [
        "Why is a glitter model of germs not exactly like a real infection?",
        "Glitter shows transfer, but cannot reproduce or cause infection."
      ]
    ]
  },
  {
    "id": "science2-1",
    "s": "Science",
    "topic": "Energy",
    "title": "Energy in everyday life",
    "goal": "Recognise that energy is involved in movement, light, sound and warming.",
    "lesson": "Energy can be transferred and is needed for changes. Moving objects, glowing lamps and warm objects show evidence of energy.",
    "example": "A moving bicycle, a glowing lamp and a ringing bell each show energy in action.",
    "scene": "energy",
    "qs": [
      {
        "q": "Which shows movement energy?",
        "a": [
          "Stationary book",
          "Rolling ball",
          "Cold still stone"
        ],
        "correct": 1,
        "why": "Energy can be transferred and is needed for changes. Moving objects, glowing lamps and warm objects show evidence of energy."
      },
      {
        "q": "Which shows light being emitted?",
        "a": [
          "Closed drawer",
          "Unlit torch",
          "Glowing lamp"
        ],
        "correct": 2,
        "why": "Energy can be transferred and is needed for changes. Moving objects, glowing lamps and warm objects show evidence of energy."
      },
      {
        "q": "Which is evidence of warming?",
        "a": [
          "Temperature rises",
          "Colour name changes",
          "Mass label changes"
        ],
        "correct": 0,
        "why": "Energy can be transferred and is needed for changes. Moving objects, glowing lamps and warm objects show evidence of energy."
      }
    ],
    "challenge": "List three examples of energy in your home and explain each.",
    "model": "Examples: fan moves, lamp emits light, kettle warms water.",
    "extension": "Explain why an object can show more than one energy change.",
    "extensionModel": "A lamp emits light and transfers energy by warming its surroundings.",
    "investigation": "Observe three safe objects and identify evidence of energy changes.",
    "assessmentQuestion": {
      "q": "Which observation is evidence of sound?",
      "a": [
        "A silent book",
        "An unlit lamp",
        "A ringing bell"
      ],
      "correct": 2,
      "why": "Energy can be transferred and is needed for changes. Moving objects, glowing lamps and warm objects show evidence of energy."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "List three examples of energy in your home and explain each.",
        "Examples: fan moves, lamp emits light, kettle warms water."
      ],
      [
        "Explain why an object can show more than one energy change.",
        "A lamp emits light and transfers energy by warming its surroundings."
      ]
    ]
  },
  {
    "id": "science2-2",
    "s": "Science",
    "topic": "Energy",
    "title": "Energy stores and forms",
    "goal": "Identify movement, thermal and chemical energy stores, and light and sound transfers.",
    "lesson": "Moving objects have kinetic energy. Warm objects have thermal energy. Food and batteries have chemical energy stores; light and sound can transfer energy.",
    "example": "A battery stores chemical energy and can transfer energy electrically to a lamp.",
    "scene": "energy",
    "qs": [
      {
        "q": "What energy store is associated with movement?",
        "a": [
          "Chemical",
          "Gravitational only",
          "Kinetic"
        ],
        "correct": 2,
        "why": "Moving objects have kinetic energy. Warm objects have thermal energy. Food and batteries have chemical energy stores; light and sound can transfer energy."
      },
      {
        "q": "What energy store is in a battery?",
        "a": [
          "Chemical",
          "Sound",
          "Light"
        ],
        "correct": 0,
        "why": "Moving objects have kinetic energy. Warm objects have thermal energy. Food and batteries have chemical energy stores; light and sound can transfer energy."
      },
      {
        "q": "What can transfer energy from a ringing bell?",
        "a": [
          "A label",
          "Sound",
          "A shadow"
        ],
        "correct": 1,
        "why": "Moving objects have kinetic energy. Warm objects have thermal energy. Food and batteries have chemical energy stores; light and sound can transfer energy."
      }
    ],
    "challenge": "Match a moving ball, warm mug and battery to energy stores.",
    "model": "Kinetic, thermal and chemical respectively.",
    "extension": "Explain why light from a lamp is a transfer rather than a battery's store.",
    "extensionModel": "The battery has a chemical store; light carries energy away from the lamp.",
    "investigation": "Sort picture cards into energy stores and observable transfers.",
    "assessmentQuestion": {
      "q": "Which object has increased kinetic energy when speeding up?",
      "a": [
        "Bicycle",
        "Stationary shelf",
        "Closed book"
      ],
      "correct": 0,
      "why": "Moving objects have kinetic energy. Warm objects have thermal energy. Food and batteries have chemical energy stores; light and sound can transfer energy."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Match a moving ball, warm mug and battery to energy stores.",
        "Kinetic, thermal and chemical respectively."
      ],
      [
        "Explain why light from a lamp is a transfer rather than a battery's store.",
        "The battery has a chemical store; light carries energy away from the lamp."
      ]
    ]
  },
  {
    "id": "science2-3",
    "s": "Science",
    "topic": "Energy",
    "title": "Energy transfer pathways",
    "goal": "Trace energy transfers between objects and surroundings.",
    "lesson": "Energy can be transferred by heating, mechanical work, electrical work, light or sound. A transfer moves energy from one place or store to another.",
    "example": "A warm mug transfers energy by heating to cooler surroundings.",
    "scene": "transfer",
    "qs": [
      {
        "q": "Where does energy move from a warm mug to?",
        "a": [
          "Cooler surroundings",
          "Nowhere",
          "Only its label"
        ],
        "correct": 0,
        "why": "Energy can be transferred by heating, mechanical work, electrical work, light or sound. A transfer moves energy from one place or store to another."
      },
      {
        "q": "How does a torch transfer energy to the room?",
        "a": [
          "By creating matter",
          "Light and heating",
          "By losing its name"
        ],
        "correct": 1,
        "why": "Energy can be transferred by heating, mechanical work, electrical work, light or sound. A transfer moves energy from one place or store to another."
      },
      {
        "q": "What is an energy transfer?",
        "a": [
          "Energy disappearing",
          "A new material",
          "Energy moving between stores or places"
        ],
        "correct": 2,
        "why": "Energy can be transferred by heating, mechanical work, electrical work, light or sound. A transfer moves energy from one place or store to another."
      }
    ],
    "challenge": "Draw arrows showing energy from a warm object to cooler surroundings.",
    "model": "Arrows point from warmer object to cooler surroundings.",
    "extension": "Explain why a hot object cools in a cooler room.",
    "extensionModel": "Energy transfers to the surroundings by heating.",
    "investigation": "Observe a cup of room-temperature water beside a cooler cup with adult permission; discuss the direction of transfer.",
    "assessmentQuestion": {
      "q": "What direction does heating transfer energy naturally?",
      "a": [
        "Cooler to warmer without input",
        "Warmer to cooler",
        "Neither"
      ],
      "correct": 1,
      "why": "Energy can be transferred by heating, mechanical work, electrical work, light or sound. A transfer moves energy from one place or store to another."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Draw arrows showing energy from a warm object to cooler surroundings.",
        "Arrows point from warmer object to cooler surroundings."
      ],
      [
        "Explain why a hot object cools in a cooler room.",
        "Energy transfers to the surroundings by heating."
      ]
    ]
  },
  {
    "id": "science2-4",
    "s": "Science",
    "topic": "Energy",
    "title": "Movement and stored energy",
    "goal": "Describe gravitational and elastic energy stores and their links to movement.",
    "lesson": "A raised object has a gravitational energy store relative to a lower position. A stretched elastic object can store energy; released objects may gain kinetic energy.",
    "example": "A ball at the top of a ramp gains kinetic energy as it rolls down.",
    "scene": "ramp",
    "qs": [
      {
        "q": "Which ball has more gravitational energy relative to the floor, all else equal?",
        "a": [
          "Lower ball",
          "Higher ball",
          "Both must be zero"
        ],
        "correct": 1,
        "why": "A raised object has a gravitational energy store relative to a lower position. A stretched elastic object can store energy; released objects may gain kinetic energy."
      },
      {
        "q": "What energy store increases as a ball speeds up?",
        "a": [
          "Chemical",
          "Sound only",
          "Kinetic"
        ],
        "correct": 2,
        "why": "A raised object has a gravitational energy store relative to a lower position. A stretched elastic object can store energy; released objects may gain kinetic energy."
      },
      {
        "q": "What can a stretched elastic band store?",
        "a": [
          "Elastic energy",
          "Light only",
          "No energy"
        ],
        "correct": 0,
        "why": "A raised object has a gravitational energy store relative to a lower position. A stretched elastic object can store energy; released objects may gain kinetic energy."
      }
    ],
    "challenge": "Draw a ball at the top and bottom of a ramp and label the changes.",
    "model": "Gravitational store decreases; kinetic store increases during descent, with some transfer to surroundings.",
    "extension": "Explain why a raised ball can move without being pushed along the slope.",
    "extensionModel": "Gravity causes motion as the gravitational store decreases.",
    "investigation": "Roll a soft ball down a low cardboard ramp into a clear space.",
    "assessmentQuestion": {
      "q": "What changes when a stretched elastic object is released?",
      "a": [
        "It creates matter",
        "Gravity stops",
        "Its elastic energy store can decrease"
      ],
      "correct": 2,
      "why": "A raised object has a gravitational energy store relative to a lower position. A stretched elastic object can store energy; released objects may gain kinetic energy."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Draw a ball at the top and bottom of a ramp and label the changes.",
        "Gravitational store decreases; kinetic store increases during descent, with some transfer to surroundings."
      ],
      [
        "Explain why a raised ball can move without being pushed along the slope.",
        "Gravity causes motion as the gravitational store decreases."
      ]
    ]
  },
  {
    "id": "science2-5",
    "s": "Science",
    "topic": "Energy",
    "title": "Energy in electrical devices",
    "goal": "Trace transfers in familiar battery-powered devices.",
    "lesson": "A battery-powered device transfers energy electrically. Outputs can include movement, light, sound and warming.",
    "example": "A battery-powered fan transfers energy to movement, sound and warming.",
    "scene": "transfer",
    "qs": [
      {
        "q": "What is the useful output of a fan?",
        "a": [
          "Only heat",
          "Chemical food",
          "Movement of air"
        ],
        "correct": 2,
        "why": "A battery-powered device transfers energy electrically. Outputs can include movement, light, sound and warming."
      },
      {
        "q": "What is a useful output of a torch?",
        "a": [
          "Light",
          "Cold",
          "Water"
        ],
        "correct": 0,
        "why": "A battery-powered device transfers energy electrically. Outputs can include movement, light, sound and warming."
      },
      {
        "q": "Where does a battery's initial energy come from?",
        "a": [
          "Nothing",
          "Chemical store",
          "A shadow"
        ],
        "correct": 1,
        "why": "A battery-powered device transfers energy electrically. Outputs can include movement, light, sound and warming."
      }
    ],
    "challenge": "Describe the energy changes in a battery-powered toy car.",
    "model": "Chemical store decreases; electrical transfer drives movement, with some sound and warming.",
    "extension": "Compare useful outputs of a torch and fan.",
    "extensionModel": "Torch: light; fan: movement of air. Both can warm surroundings.",
    "investigation": "Observe a safe enclosed battery-powered device. Do not open or alter it.",
    "assessmentQuestion": {
      "q": "Which is an observable output of a working buzzer?",
      "a": [
        "Sound",
        "New matter",
        "A chemical label"
      ],
      "correct": 0,
      "why": "A battery-powered device transfers energy electrically. Outputs can include movement, light, sound and warming."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Describe the energy changes in a battery-powered toy car.",
        "Chemical store decreases; electrical transfer drives movement, with some sound and warming."
      ],
      [
        "Compare useful outputs of a torch and fan.",
        "Torch: light; fan: movement of air. Both can warm surroundings."
      ]
    ]
  },
  {
    "id": "science2-6",
    "s": "Science",
    "topic": "Energy",
    "title": "Ramp investigation",
    "goal": "Plan and interpret a fair test of ramp height and travel distance.",
    "lesson": "Change the ramp height, keep the ball, surface and release method the same, and measure travel distance. Repeat trials to check consistency.",
    "example": "Model results: low ramp 20 cm, medium 40 cm, high 60 cm on the same surface.",
    "scene": "ramp",
    "qs": [
      {
        "q": "What is deliberately changed?",
        "a": [
          "Ramp height",
          "Ball and surface too",
          "Measuring unit"
        ],
        "correct": 0,
        "why": "Change the ramp height, keep the ball, surface and release method the same, and measure travel distance. Repeat trials to check consistency."
      },
      {
        "q": "What is measured?",
        "a": [
          "Ball colour",
          "Distance travelled",
          "Ramp name"
        ],
        "correct": 1,
        "why": "Change the ramp height, keep the ball, surface and release method the same, and measure travel distance. Repeat trials to check consistency."
      },
      {
        "q": "Why repeat trials?",
        "a": [
          "Guarantee a chosen answer",
          "Avoid evidence",
          "Check consistency"
        ],
        "correct": 2,
        "why": "Change the ramp height, keep the ball, surface and release method the same, and measure travel distance. Repeat trials to check consistency."
      }
    ],
    "challenge": "Write a fair-test plan with one changed factor and two controls.",
    "model": "Change height; keep ball and surface/release method the same; measure distance.",
    "extension": "Use the model results to make a conclusion and explain their limitation.",
    "extensionModel": "Greater height gave longer distance in the model; real measurements may differ.",
    "investigation": "Use a soft ball and low ramp, measure three runs per height in a clear area.",
    "assessmentQuestion": {
      "q": "Which factor should stay the same in this test?",
      "a": [
        "Ramp height",
        "The ball",
        "Measured distance"
      ],
      "correct": 1,
      "why": "Change the ramp height, keep the ball, surface and release method the same, and measure travel distance. Repeat trials to check consistency."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Write a fair-test plan with one changed factor and two controls.",
        "Change height; keep ball and surface/release method the same; measure distance."
      ],
      [
        "Use the model results to make a conclusion and explain their limitation.",
        "Greater height gave longer distance in the model; real measurements may differ."
      ]
    ]
  },
  {
    "id": "science2-7",
    "s": "Science",
    "topic": "Energy",
    "title": "Sound and vibration",
    "goal": "Explain how vibrations produce sound and transfer energy.",
    "lesson": "A vibrating object can cause nearby air particles to vibrate, transferring energy as sound. Sound can become quieter as it spreads or is absorbed.",
    "example": "A ruler gently twanged over a table vibrates and makes a sound.",
    "scene": "sound",
    "qs": [
      {
        "q": "What produces sound in a plucked string?",
        "a": [
          "Melting",
          "Vibration",
          "Freezing"
        ],
        "correct": 1,
        "why": "A vibrating object can cause nearby air particles to vibrate, transferring energy as sound. Sound can become quieter as it spreads or is absorbed."
      },
      {
        "q": "What happens to nearby air when sound travels?",
        "a": [
          "All particles vanish",
          "Air becomes solid",
          "Particles vibrate"
        ],
        "correct": 2,
        "why": "A vibrating object can cause nearby air particles to vibrate, transferring energy as sound. Sound can become quieter as it spreads or is absorbed."
      },
      {
        "q": "Which material may reduce transmitted sound?",
        "a": [
          "Soft fabric",
          "A light beam",
          "A printed number"
        ],
        "correct": 0,
        "why": "A vibrating object can cause nearby air particles to vibrate, transferring energy as sound. Sound can become quieter as it spreads or is absorbed."
      }
    ],
    "challenge": "Describe how a vibrating ruler produces sound.",
    "model": "It vibrates and causes nearby air particles to vibrate, carrying sound.",
    "extension": "Explain why a sound might be quieter farther from the source.",
    "extensionModel": "Sound energy spreads out and some can be absorbed.",
    "investigation": "Gently tap or twang a short plastic ruler on a desk at a quiet volume.",
    "assessmentQuestion": {
      "q": "Which observation suggests vibration?",
      "a": [
        "A still ruler is labelled",
        "A book is closed",
        "A plucked string moves back and forth"
      ],
      "correct": 2,
      "why": "A vibrating object can cause nearby air particles to vibrate, transferring energy as sound. Sound can become quieter as it spreads or is absorbed."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Describe how a vibrating ruler produces sound.",
        "It vibrates and causes nearby air particles to vibrate, carrying sound."
      ],
      [
        "Explain why a sound might be quieter farther from the source.",
        "Sound energy spreads out and some can be absorbed."
      ]
    ]
  },
  {
    "id": "science2-8",
    "s": "Science",
    "topic": "Energy",
    "title": "Thermal energy and insulation",
    "goal": "Explain warming, cooling and the purpose of insulation.",
    "lesson": "Energy transfers by heating from warmer objects to cooler surroundings. Insulation reduces the rate of transfer.",
    "example": "A fabric sleeve slows the cooling of a warm cup.",
    "scene": "heat",
    "qs": [
      {
        "q": "What does insulation do?",
        "a": [
          "Creates energy",
          "Stops time",
          "Slows energy transfer by heating"
        ],
        "correct": 2,
        "why": "Energy transfers by heating from warmer objects to cooler surroundings. Insulation reduces the rate of transfer."
      },
      {
        "q": "Which way does energy transfer from warm water?",
        "a": [
          "To cooler surroundings",
          "From cooler air without input",
          "Nowhere"
        ],
        "correct": 0,
        "why": "Energy transfers by heating from warmer objects to cooler surroundings. Insulation reduces the rate of transfer."
      },
      {
        "q": "What should be measured in a cooling test?",
        "a": [
          "Cup colour only",
          "Temperature over time",
          "Names"
        ],
        "correct": 1,
        "why": "Energy transfers by heating from warmer objects to cooler surroundings. Insulation reduces the rate of transfer."
      }
    ],
    "challenge": "Plan a comparison of two cup coverings using safe water.",
    "model": "Same cups and starting temperature, different coverings; measure temperature at equal times.",
    "extension": "Explain why a blanket helps a warm object cool more slowly.",
    "extensionModel": "It reduces the rate of energy transfer to cooler surroundings.",
    "investigation": "Use adult-supervised lukewarm water only; compare covered and uncovered cups.",
    "assessmentQuestion": {
      "q": "Which result suggests better insulation?",
      "a": [
        "Smaller temperature decrease in equal time",
        "A brighter label",
        "More spilled water"
      ],
      "correct": 0,
      "why": "Energy transfers by heating from warmer objects to cooler surroundings. Insulation reduces the rate of transfer."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Plan a comparison of two cup coverings using safe water.",
        "Same cups and starting temperature, different coverings; measure temperature at equal times."
      ],
      [
        "Explain why a blanket helps a warm object cool more slowly.",
        "It reduces the rate of energy transfer to cooler surroundings."
      ]
    ]
  },
  {
    "id": "science2-9",
    "s": "Science",
    "topic": "Energy",
    "title": "Conservation of energy",
    "goal": "Explain that energy is transferred, not created or destroyed.",
    "lesson": "Energy is conserved: it is not created or destroyed. It can be transferred to surroundings and spread out, making it less useful for a task.",
    "example": "A slowing ball transfers energy to surroundings through friction, warming and sound.",
    "scene": "transfer",
    "qs": [
      {
        "q": "What happens to energy when a ball stops?",
        "a": [
          "It has transferred to surroundings",
          "It is destroyed",
          "It was never there"
        ],
        "correct": 0,
        "why": "Energy is conserved: it is not created or destroyed. It can be transferred to surroundings and spread out, making it less useful for a task."
      },
      {
        "q": "Which statement is correct?",
        "a": [
          "Energy appears from nothing",
          "Energy is conserved",
          "Energy disappears completely"
        ],
        "correct": 1,
        "why": "Energy is conserved: it is not created or destroyed. It can be transferred to surroundings and spread out, making it less useful for a task."
      },
      {
        "q": "What can friction cause?",
        "a": [
          "Mass vanishing",
          "Time stopping",
          "Warming"
        ],
        "correct": 2,
        "why": "Energy is conserved: it is not created or destroyed. It can be transferred to surroundings and spread out, making it less useful for a task."
      }
    ],
    "challenge": "Draw an energy transfer chain for a slowing rolling ball.",
    "model": "Kinetic store decreases; transfers to thermal stores and sound.",
    "extension": "Explain why a stopped ball does not mean energy has disappeared.",
    "extensionModel": "Energy has transferred to surrounding objects and air.",
    "investigation": "Rub hands gently together and discuss warming; stop if uncomfortable.",
    "assessmentQuestion": {
      "q": "Where may energy go when brakes slow a bicycle?",
      "a": [
        "Nowhere",
        "Thermal stores of brakes and surroundings",
        "Into a new substance necessarily"
      ],
      "correct": 1,
      "why": "Energy is conserved: it is not created or destroyed. It can be transferred to surroundings and spread out, making it less useful for a task."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Draw an energy transfer chain for a slowing rolling ball.",
        "Kinetic store decreases; transfers to thermal stores and sound."
      ],
      [
        "Explain why a stopped ball does not mean energy has disappeared.",
        "Energy has transferred to surrounding objects and air."
      ]
    ]
  },
  {
    "id": "science2-10",
    "s": "Science",
    "topic": "Energy",
    "title": "Energy enquiry and conclusions",
    "goal": "Use evidence to draw and evaluate conclusions about energy.",
    "lesson": "A conclusion describes what results show. Repeats and controlled variables help judge reliability; predictions must be distinguished from observations.",
    "example": "Model cooling data: cup A loses 4°C and cup B loses 9°C in ten minutes, suggesting A insulates better.",
    "scene": "heat",
    "qs": [
      {
        "q": "Which cup lost less temperature in the example?",
        "a": [
          "B",
          "A",
          "Both equally"
        ],
        "correct": 1,
        "why": "A conclusion describes what results show. Repeats and controlled variables help judge reliability; predictions must be distinguished from observations."
      },
      {
        "q": "What supports a conclusion?",
        "a": [
          "A wish",
          "An unrelated drawing",
          "Measured or labelled model data"
        ],
        "correct": 2,
        "why": "A conclusion describes what results show. Repeats and controlled variables help judge reliability; predictions must be distinguished from observations."
      },
      {
        "q": "What improves reliability?",
        "a": [
          "Repeat measurements",
          "Change everything",
          "Delete unexpected data"
        ],
        "correct": 0,
        "why": "A conclusion describes what results show. Repeats and controlled variables help judge reliability; predictions must be distinguished from observations."
      }
    ],
    "challenge": "Write a conclusion from the model cooling data.",
    "model": "A cooled 5°C less than B, suggesting better insulation under the model conditions.",
    "extension": "Describe how to improve the investigation and why.",
    "extensionModel": "Repeat trials, control starting temperatures and cup sizes, and compare results.",
    "investigation": "Create a results table with headings, units and space for repeated measurements.",
    "assessmentQuestion": {
      "q": "What should simulated results be called?",
      "a": [
        "Actual measurements",
        "Guaranteed facts",
        "Model results"
      ],
      "correct": 2,
      "why": "A conclusion describes what results show. Repeats and controlled variables help judge reliability; predictions must be distinguished from observations."
    },
    "term": "Term 1B",
    "termUnit": "sc2",
    "writtenPractice": [
      [
        "Write a conclusion from the model cooling data.",
        "A cooled 5°C less than B, suggesting better insulation under the model conditions."
      ],
      [
        "Describe how to improve the investigation and why.",
        "Repeat trials, control starting temperatures and cup sizes, and compare results."
      ]
    ]
  },
  {
    "id": "science3-1",
    "s": "Science",
    "topic": "Materials",
    "title": "Materials and objects",
    "goal": "Distinguish an object from the material it is made of.",
    "lesson": "A material is what an object is made from. Different materials can be chosen for their useful properties.",
    "example": "A spoon may be made from metal, wood or plastic.",
    "scene": "materials",
    "qs": [
      {
        "q": "Which is a material?",
        "a": [
          "Spoon",
          "Chair",
          "Metal"
        ],
        "correct": 2,
        "why": "A material is what an object is made from. Different materials can be chosen for their useful properties."
      },
      {
        "q": "Which is an object?",
        "a": [
          "Cup",
          "Glass as a material",
          "Wood"
        ],
        "correct": 0,
        "why": "A material is what an object is made from. Different materials can be chosen for their useful properties."
      },
      {
        "q": "Why choose a material?",
        "a": [
          "Its name is longest",
          "Its properties suit the purpose",
          "It must be liquid"
        ],
        "correct": 1,
        "why": "A material is what an object is made from. Different materials can be chosen for their useful properties."
      }
    ],
    "challenge": "Name three objects and the materials they are made from.",
    "model": "Examples: wooden pencil, metal spoon, plastic ruler.",
    "extension": "Explain why a spoon can be made from different materials.",
    "extensionModel": "Different materials can provide useful strength, shape or resistance to water.",
    "investigation": "Sort familiar safe objects by material without breaking or tasting them.",
    "assessmentQuestion": {
      "q": "Which describes what a glass bottle is made from?",
      "a": [
        "Glass",
        "Bottle",
        "Lid"
      ],
      "correct": 0,
      "why": "A material is what an object is made from. Different materials can be chosen for their useful properties."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Name three objects and the materials they are made from.",
        "Examples: wooden pencil, metal spoon, plastic ruler."
      ],
      [
        "Explain why a spoon can be made from different materials.",
        "Different materials can provide useful strength, shape or resistance to water."
      ]
    ]
  },
  {
    "id": "science3-2",
    "s": "Science",
    "topic": "Materials",
    "title": "The particle model",
    "goal": "Explain that matter is represented by tiny particles.",
    "lesson": "The particle model represents matter as tiny particles too small to see individually with our eyes. Particles are always moving.",
    "example": "A drop of food colouring gradually spreads through still water, consistent with particle movement.",
    "scene": "particles",
    "qs": [
      {
        "q": "Can you see individual water particles with your eyes?",
        "a": [
          "No",
          "Yes as bubbles",
          "Only in sunlight"
        ],
        "correct": 0,
        "why": "The particle model represents matter as tiny particles too small to see individually with our eyes. Particles are always moving."
      },
      {
        "q": "What does the particle model represent?",
        "a": [
          "Light switches",
          "Matter",
          "Animal organs only"
        ],
        "correct": 1,
        "why": "The particle model represents matter as tiny particles too small to see individually with our eyes. Particles are always moving."
      },
      {
        "q": "What happens to particles?",
        "a": [
          "They are always still",
          "They vanish at room temperature",
          "They move"
        ],
        "correct": 2,
        "why": "The particle model represents matter as tiny particles too small to see individually with our eyes. Particles are always moving."
      }
    ],
    "challenge": "Draw a particle model of a small amount of matter.",
    "model": "Use many tiny dots; explain that real particles are much smaller.",
    "extension": "Explain why a food colouring drop spreading supports the particle model.",
    "extensionModel": "The spreading is consistent with particles moving and mixing.",
    "investigation": "Observe an adult place a tiny drop of food colouring into still water; do not drink it.",
    "assessmentQuestion": {
      "q": "Why are particle diagrams models?",
      "a": [
        "They show actual particle size",
        "They simplify what cannot be seen directly",
        "They are photographs"
      ],
      "correct": 1,
      "why": "The particle model represents matter as tiny particles too small to see individually with our eyes. Particles are always moving."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw a particle model of a small amount of matter.",
        "Use many tiny dots; explain that real particles are much smaller."
      ],
      [
        "Explain why a food colouring drop spreading supports the particle model.",
        "The spreading is consistent with particles moving and mixing."
      ]
    ]
  },
  {
    "id": "science3-3",
    "s": "Science",
    "topic": "Materials",
    "title": "Particles in solids",
    "goal": "Describe the arrangement and movement of solid particles.",
    "lesson": "Solid particles are close together and vibrate around fixed positions. A solid object generally keeps its own shape.",
    "example": "A solid ice cube keeps its shape until it melts or is broken.",
    "scene": "solid",
    "qs": [
      {
        "q": "How are solid particles arranged?",
        "a": [
          "Very far apart",
          "Close together",
          "Only at edges"
        ],
        "correct": 1,
        "why": "Solid particles are close together and vibrate around fixed positions. A solid object generally keeps its own shape."
      },
      {
        "q": "How do solid particles move?",
        "a": [
          "Never move",
          "Flow freely past each other",
          "Vibrate around fixed positions"
        ],
        "correct": 2,
        "why": "Solid particles are close together and vibrate around fixed positions. A solid object generally keeps its own shape."
      },
      {
        "q": "What is a typical property of a solid object?",
        "a": [
          "Keeps shape unless changed by force or conditions",
          "Always takes container shape",
          "Always spreads like gas"
        ],
        "correct": 0,
        "why": "Solid particles are close together and vibrate around fixed positions. A solid object generally keeps its own shape."
      }
    ],
    "challenge": "Draw a solid particle diagram using close dots.",
    "model": "Dots close together with small vibration arrows.",
    "extension": "Explain why a solid block keeps its shape.",
    "extensionModel": "Particles remain in relatively fixed positions.",
    "investigation": "Arrange counters close together on paper and gently wiggle each without swapping positions.",
    "assessmentQuestion": {
      "q": "Which diagram represents a solid best?",
      "a": [
        "Widely separated stationary dots",
        "Particles only at the surface",
        "Close particles vibrating in fixed positions"
      ],
      "correct": 2,
      "why": "Solid particles are close together and vibrate around fixed positions. A solid object generally keeps its own shape."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw a solid particle diagram using close dots.",
        "Dots close together with small vibration arrows."
      ],
      [
        "Explain why a solid block keeps its shape.",
        "Particles remain in relatively fixed positions."
      ]
    ]
  },
  {
    "id": "science3-4",
    "s": "Science",
    "topic": "Materials",
    "title": "Particles in liquids",
    "goal": "Describe how closely packed liquid particles move.",
    "lesson": "Liquid particles are close together but can move past each other. This lets a liquid flow and take the shape of its container.",
    "example": "Water poured into a wide dish spreads to fit its new container.",
    "scene": "liquid",
    "qs": [
      {
        "q": "How do liquid particles move?",
        "a": [
          "Only vibrate in fixed positions",
          "Never move",
          "Past one another"
        ],
        "correct": 2,
        "why": "Liquid particles are close together but can move past each other. This lets a liquid flow and take the shape of its container."
      },
      {
        "q": "Do liquid particles remain close together?",
        "a": [
          "Yes",
          "No, always very far apart",
          "Only when frozen"
        ],
        "correct": 0,
        "why": "Liquid particles are close together but can move past each other. This lets a liquid flow and take the shape of its container."
      },
      {
        "q": "Why can liquids flow?",
        "a": [
          "Particles disappear",
          "Particles move past each other",
          "Liquids have no particles"
        ],
        "correct": 1,
        "why": "Liquid particles are close together but can move past each other. This lets a liquid flow and take the shape of its container."
      }
    ],
    "challenge": "Draw a liquid particle model with arrows showing movement.",
    "model": "Close irregular dots with arrows showing movement past each other.",
    "extension": "Compare solid and liquid particles in two sentences.",
    "extensionModel": "Both are close; solids vibrate around fixed positions, liquids move past each other.",
    "investigation": "Move closely packed counters around on paper to model liquid motion.",
    "assessmentQuestion": {
      "q": "Which property results from liquid particles moving past one another?",
      "a": [
        "Flowing",
        "Becoming invisible",
        "Losing all mass"
      ],
      "correct": 0,
      "why": "Liquid particles are close together but can move past each other. This lets a liquid flow and take the shape of its container."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw a liquid particle model with arrows showing movement.",
        "Close irregular dots with arrows showing movement past each other."
      ],
      [
        "Compare solid and liquid particles in two sentences.",
        "Both are close; solids vibrate around fixed positions, liquids move past each other."
      ]
    ]
  },
  {
    "id": "science3-5",
    "s": "Science",
    "topic": "Materials",
    "title": "Solids and liquids in containers",
    "goal": "Compare shape and volume when solids and liquids are moved.",
    "lesson": "A liquid takes the shape of its container but keeps approximately the same volume when transferred without spilling. A solid generally keeps its shape.",
    "example": "100 mL of water has the same volume in a tall or wide cup if none spills.",
    "scene": "containers",
    "qs": [
      {
        "q": "What changes when water is poured into a wider cup?",
        "a": [
          "Shape",
          "Amount if none spills",
          "Material"
        ],
        "correct": 0,
        "why": "A liquid takes the shape of its container but keeps approximately the same volume when transferred without spilling. A solid generally keeps its shape."
      },
      {
        "q": "What remains approximately the same?",
        "a": [
          "Container shape",
          "Volume",
          "Water height always"
        ],
        "correct": 1,
        "why": "A liquid takes the shape of its container but keeps approximately the same volume when transferred without spilling. A solid generally keeps its shape."
      },
      {
        "q": "What normally happens to a solid block when moved?",
        "a": [
          "Flows to fill cup",
          "Turns into gas",
          "Keeps its shape"
        ],
        "correct": 2,
        "why": "A liquid takes the shape of its container but keeps approximately the same volume when transferred without spilling. A solid generally keeps its shape."
      }
    ],
    "challenge": "Draw 100 mL of water in two differently shaped containers.",
    "model": "Different outlines and water heights; label both 100 mL.",
    "extension": "Explain why the water level may be lower in a wider cup.",
    "extensionModel": "The same volume spreads over a larger area.",
    "investigation": "With adult permission pour measured water between plastic containers; wipe spills.",
    "assessmentQuestion": {
      "q": "What is a suitable unit for measuring the volume of water?",
      "a": [
        "cm of length alone",
        "mL",
        "°C"
      ],
      "correct": 1,
      "why": "A liquid takes the shape of its container but keeps approximately the same volume when transferred without spilling. A solid generally keeps its shape."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw 100 mL of water in two differently shaped containers.",
        "Different outlines and water heights; label both 100 mL."
      ],
      [
        "Explain why the water level may be lower in a wider cup.",
        "The same volume spreads over a larger area."
      ]
    ]
  },
  {
    "id": "science3-6",
    "s": "Science",
    "topic": "Materials",
    "title": "Powders and grains",
    "goal": "Explain why powders can pour even though individual grains are solid.",
    "lesson": "Powders consist of many small solid grains. The grains move past each other when poured, but each grain keeps its shape.",
    "example": "Dry rice pours into a cup, yet individual grains remain solid.",
    "scene": "grains",
    "qs": [
      {
        "q": "Is each dry rice grain solid or liquid?",
        "a": [
          "Liquid",
          "Solid",
          "Gas"
        ],
        "correct": 1,
        "why": "Powders consist of many small solid grains. The grains move past each other when poured, but each grain keeps its shape."
      },
      {
        "q": "Why does dry sand pour?",
        "a": [
          "Every grain melts",
          "It has no particles",
          "Solid grains move past each other"
        ],
        "correct": 2,
        "why": "Powders consist of many small solid grains. The grains move past each other when poured, but each grain keeps its shape."
      },
      {
        "q": "How can you distinguish dry grains from water?",
        "a": [
          "Look for individual solid grains",
          "Only compare colour",
          "Taste them"
        ],
        "correct": 0,
        "why": "Powders consist of many small solid grains. The grains move past each other when poured, but each grain keeps its shape."
      }
    ],
    "challenge": "Describe how rice and water behave when poured.",
    "model": "Both flow as a group; rice consists of solid grains while water is a liquid.",
    "extension": "Explain why pouring does not prove a material is a liquid.",
    "extensionModel": "Many small solid grains can move past one another.",
    "investigation": "Compare dry rice in a clear sealed container with water in another; do not taste.",
    "assessmentQuestion": {
      "q": "Which is an example of a collection of solid grains?",
      "a": [
        "Water",
        "Cooking oil",
        "Dry sugar"
      ],
      "correct": 2,
      "why": "Powders consist of many small solid grains. The grains move past each other when poured, but each grain keeps its shape."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Describe how rice and water behave when poured.",
        "Both flow as a group; rice consists of solid grains while water is a liquid."
      ],
      [
        "Explain why pouring does not prove a material is a liquid.",
        "Many small solid grains can move past one another."
      ]
    ]
  },
  {
    "id": "science3-7",
    "s": "Science",
    "topic": "Materials",
    "title": "Melting",
    "goal": "Describe melting as a change from solid to liquid.",
    "lesson": "Melting occurs when a solid changes into a liquid as energy is transferred to it by heating.",
    "example": "Ice becomes liquid water as it melts in a warmer place.",
    "scene": "melt",
    "qs": [
      {
        "q": "Melting changes a solid into what?",
        "a": [
          "Gas directly in this example",
          "Another solid",
          "Liquid"
        ],
        "correct": 2,
        "why": "Melting occurs when a solid changes into a liquid as energy is transferred to it by heating."
      },
      {
        "q": "What happens when ice melts?",
        "a": [
          "It becomes liquid water",
          "It disappears completely",
          "It becomes a different substance"
        ],
        "correct": 0,
        "why": "Melting occurs when a solid changes into a liquid as energy is transferred to it by heating."
      },
      {
        "q": "What is transferred to melting ice from warmer surroundings?",
        "a": [
          "A new name only",
          "Energy",
          "Nothing"
        ],
        "correct": 1,
        "why": "Melting occurs when a solid changes into a liquid as energy is transferred to it by heating."
      }
    ],
    "challenge": "Draw and label ice before and after melting.",
    "model": "Solid ice → liquid water; label energy transfer in.",
    "extension": "Explain what happens to particle movement during melting.",
    "extensionModel": "Particles gain energy and can move past one another rather than staying in fixed positions.",
    "investigation": "Observe a small ice cube in a dish and record its appearance over time.",
    "assessmentQuestion": {
      "q": "Which is an example of melting?",
      "a": [
        "Ice becoming water",
        "Water becoming ice",
        "Rice being poured"
      ],
      "correct": 0,
      "why": "Melting occurs when a solid changes into a liquid as energy is transferred to it by heating."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw and label ice before and after melting.",
        "Solid ice → liquid water; label energy transfer in."
      ],
      [
        "Explain what happens to particle movement during melting.",
        "Particles gain energy and can move past one another rather than staying in fixed positions."
      ]
    ]
  },
  {
    "id": "science3-8",
    "s": "Science",
    "topic": "Materials",
    "title": "Solidifying",
    "goal": "Describe solidifying as a change from liquid to solid.",
    "lesson": "Solidifying happens when a liquid changes into a solid as energy transfers away. Freezing is solidifying, often used when talking about water.",
    "example": "Liquid water becomes solid ice in a freezer.",
    "scene": "freeze",
    "qs": [
      {
        "q": "Solidifying changes liquid into what?",
        "a": [
          "Solid",
          "Gas",
          "A new element"
        ],
        "correct": 0,
        "why": "Solidifying happens when a liquid changes into a solid as energy transfers away. Freezing is solidifying, often used when talking about water."
      },
      {
        "q": "What happens to water in a freezer?",
        "a": [
          "It always boils",
          "It can become ice",
          "It disappears"
        ],
        "correct": 1,
        "why": "Solidifying happens when a liquid changes into a solid as energy transfers away. Freezing is solidifying, often used when talking about water."
      },
      {
        "q": "Which direction does energy transfer during freezing?",
        "a": [
          "Into water from a hotter source",
          "Nowhere",
          "Away from the water"
        ],
        "correct": 2,
        "why": "Solidifying happens when a liquid changes into a solid as energy transfers away. Freezing is solidifying, often used when talking about water."
      }
    ],
    "challenge": "Draw water changing into ice with an energy-transfer arrow.",
    "model": "Liquid → solid; arrow showing energy leaving.",
    "extension": "Explain how freezing differs from melting.",
    "extensionModel": "Freezing is liquid to solid, energy transfers away; melting reverses this.",
    "investigation": "Ask an adult to freeze water in a suitable plastic ice tray; observe later.",
    "assessmentQuestion": {
      "q": "Which is an example of solidifying?",
      "a": [
        "Ice becoming water",
        "Liquid water becoming ice",
        "A spoon being moved"
      ],
      "correct": 1,
      "why": "Solidifying happens when a liquid changes into a solid as energy transfers away. Freezing is solidifying, often used when talking about water."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw water changing into ice with an energy-transfer arrow.",
        "Liquid → solid; arrow showing energy leaving."
      ],
      [
        "Explain how freezing differs from melting.",
        "Freezing is liquid to solid, energy transfers away; melting reverses this."
      ]
    ]
  },
  {
    "id": "science3-9",
    "s": "Science",
    "topic": "Materials",
    "title": "Investigating melting rates",
    "goal": "Plan a fair test comparing how quickly ice melts.",
    "lesson": "Change one factor, such as location temperature, and control ice size, container and start time. Measure time to melt.",
    "example": "Model results: ice in a warmer room melts in 8 minutes; in a cooler room it melts in 15 minutes.",
    "scene": "melt",
    "qs": [
      {
        "q": "What is changed in the example?",
        "a": [
          "Ice size as well",
          "Location temperature",
          "Start time as well"
        ],
        "correct": 1,
        "why": "Change one factor, such as location temperature, and control ice size, container and start time. Measure time to melt."
      },
      {
        "q": "What is measured?",
        "a": [
          "Colour of the cup",
          "Number of labels",
          "Time to melt"
        ],
        "correct": 2,
        "why": "Change one factor, such as location temperature, and control ice size, container and start time. Measure time to melt."
      },
      {
        "q": "Which should be controlled?",
        "a": [
          "Starting ice size",
          "Temperature being compared",
          "Melting time"
        ],
        "correct": 0,
        "why": "Change one factor, such as location temperature, and control ice size, container and start time. Measure time to melt."
      }
    ],
    "challenge": "Plan the test with a prediction, controls and measurement.",
    "model": "Predict warmer location faster; equal cubes, containers and start times; measure minutes.",
    "extension": "Use the model data to compare melting rates and suggest an improvement.",
    "extensionModel": "Warmer location was 7 minutes faster; repeat with equal ice sizes.",
    "investigation": "Use equal ice cubes in safe locations away from electrical devices; time them with adult permission.",
    "assessmentQuestion": {
      "q": "Which result supports faster melting?",
      "a": [
        "Bigger starting ice",
        "A darker label",
        "Shorter time to melt"
      ],
      "correct": 2,
      "why": "Change one factor, such as location temperature, and control ice size, container and start time. Measure time to melt."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Plan the test with a prediction, controls and measurement.",
        "Predict warmer location faster; equal cubes, containers and start times; measure minutes."
      ],
      [
        "Use the model data to compare melting rates and suggest an improvement.",
        "Warmer location was 7 minutes faster; repeat with equal ice sizes."
      ]
    ]
  },
  {
    "id": "science3-10",
    "s": "Science",
    "topic": "Materials",
    "title": "Reversible changes and evidence",
    "goal": "Explain how melting and solidifying can reverse each other.",
    "lesson": "Melting and solidifying are changes of state. The material remains the same substance; water can melt and freeze again.",
    "example": "An ice cube melts into water, which can then be frozen again.",
    "scene": "cycle",
    "qs": [
      {
        "q": "Which reverses melting of water?",
        "a": [
          "Cutting paper",
          "Mixing sand",
          "Freezing"
        ],
        "correct": 2,
        "why": "Melting and solidifying are changes of state. The material remains the same substance; water can melt and freeze again."
      },
      {
        "q": "Is ice a different substance from liquid water?",
        "a": [
          "No",
          "Yes, always",
          "Only outdoors"
        ],
        "correct": 0,
        "why": "Melting and solidifying are changes of state. The material remains the same substance; water can melt and freeze again."
      },
      {
        "q": "What evidence shows reversibility?",
        "a": [
          "The cup changes colour",
          "Water can become ice again",
          "A label is removed"
        ],
        "correct": 1,
        "why": "Melting and solidifying are changes of state. The material remains the same substance; water can melt and freeze again."
      }
    ],
    "challenge": "Draw a cycle showing ice, water and energy transfers.",
    "model": "Ice → water by heating; water → ice by cooling.",
    "extension": "Explain why melting ice is a reversible change and use the particle model.",
    "extensionModel": "It remains water; particles move past each other in liquid and return to fixed positions on freezing.",
    "investigation": "Observe a melt-and-refreeze cycle with adult help; record only actual observations.",
    "assessmentQuestion": {
      "q": "What remains the same during melting and freezing of pure water?",
      "a": [
        "The substance",
        "The shape always",
        "The particle arrangement"
      ],
      "correct": 0,
      "why": "Melting and solidifying are changes of state. The material remains the same substance; water can melt and freeze again."
    },
    "term": "Term 2A",
    "unit": "s3",
    "writtenPractice": [
      [
        "Draw a cycle showing ice, water and energy transfers.",
        "Ice → water by heating; water → ice by cooling."
      ],
      [
        "Explain why melting ice is a reversible change and use the particle model.",
        "It remains water; particles move past each other in liquid and return to fixed positions on freezing."
      ]
    ]
  }
];
const SCIENCE_EXTRA_QUESTIONS=[["Name one job of the skeleton.|Support the body|Make food|Pump blood","Which body part contains many small bones?|Hand|Hair|Tooth enamel"],["Which structure is made of a series of bones down the back?|Spine|Humerus|Femur","Which structure is at the base of the trunk?|Pelvis|Skull|Humerus"],["Why is a skeleton useful when standing?|It supports the body against gravity|It makes all organs invisible|It replaces muscles","Which statement is accurate?|Bones help protect some organs|Every organ is inside the skull|Ribs protect the knees"],["Which action uses a hinge joint?|Bending a knee|Turning a shoulder in a circle|Growing hair","Why do joints differ?|They allow different kinds of movement|All joints are identical|They are all made of string"],["What connects a muscle to a bone?|Tendon|Hair|Tooth","Which statement about muscles is correct?|They can pull when they contract|They actively push bones apart|They never change length"],["What is a useful feature of a model?|It can show how parts interact|It must be made from real bones|It replaces observation","Which part of an arm model should be rigid?|Card strips representing bones|String representing muscle|Loose elastic"],["Which animal is a vertebrate even though it has no legs?|Snake|Earthworm|Slug","Which feature is not enough to identify a vertebrate?|Having eyes|Having a backbone|Having a spine"],["Which animal has a soft body without a backbone?|Earthworm|Dog|Lizard","Why do many arthropods shed their external skeleton as they grow?|To make room for growth|To develop a backbone|To become plants"],["Which is a safe action when ill?|Tell a trusted adult|Choose an unknown medicine|Share a prescription","Which habit helps support health?|Getting enough sleep|Taking medicine without advice|Never washing hands"],["What does soap and water help remove from hands?|Germs and dirt|Finger bones|All future illnesses","Which statement is accurate?|Not all diseases are infectious|All illness spreads by touch|Every microbe causes illness"],["What shows energy being transferred by heating?|A cold spoon warming in warm water|A printed thermometer picture|A number written on a desk","Which item produces sound when it rings?|Bell|Silent stone|Unlit candle"],["What store is associated with food?|Chemical|Kinetic when sitting still|Sound","Which object has a thermal energy store?|A warm cup|Only objects that glow|Only batteries"],["What transfer occurs when sunlight warms a surface?|Energy transferred by light and absorbed|Matter leaves the Sun and forms the surface|The surface creates energy","Which is evidence of an energy transfer?|A cooler object gets warmer|An object is renamed|A colour is written"],["Two identical balls are held at different heights. Which has the smaller gravitational store relative to the floor?|The lower ball|The higher ball|They cannot have any","What may happen to kinetic energy as a rolling ball slows?|It decreases|It always increases|It becomes new matter"],["What is a useful output from a battery-powered speaker?|Sound|Ice|A new battery","Which output may be unwanted in a torch?|Warming the casing|Light|Illuminating a path"],["Which makes a ramp test less fair?|Using a different ball for each height|Releasing the same ball without pushing|Using the same surface","What should a distance column include?|A unit such as cm|A prediction only|The word temperature"],["What happens when a plucked ruler stops vibrating?|Its sound becomes quieter or stops|Its sound becomes stronger forever|It freezes","What can carry sound between a source and your ear?|Air|Only light|A shadow"],["Which cup likely cools more slowly under the same conditions?|An insulated cup|A cup with no insulation|They must cool at identical rates","Which device measures temperature?|Thermometer|Ruler|Balance"],["When a lamp is switched on, what can happen besides light emission?|It can warm its surroundings|Energy is created from nothing|The room loses all matter","Which statement describes a less useful energy transfer?|A motor warms the surrounding air|A fan moves air as intended|A torch lights a path as intended"],["What should you do with an unexpected measurement?|Record it and investigate possible causes|Delete it automatically|Replace it with a prediction","Which is a good conclusion?|A statement supported by results|A question with no evidence|An invented number"],["Which pair names two materials?|Wood and metal|Spoon and chair|Cup and bottle","Which property is useful for a raincoat?|Water resistance|Absorbing as much water as possible|Breaking easily"],["What is one limitation of a particle diagram?|Its dots are much larger than real particles|It proves particles do not exist|It shows exact particle colours","Which statement is correct?|Particles in matter move|Only living things have particles|All particles can be seen with the unaided eye"],["Which change can alter the shape of a solid without melting it?|Bending a piece of card|Pouring water|Cooling liquid into ice","Which statement explains a solid's usual shape?|Its particles stay in relatively fixed positions|Its particles are widely spaced and free to move|It contains no particles"],["Which property is typical of a liquid?|It flows to fit the container|It always keeps its own shape|It cannot be poured","What is similar about solid and liquid particle models?|Particles are close together|They have identical movement|Both have no particles"],["What could reduce the volume of water during pouring?|Spilling some water|Changing container shape alone|Using a wider cup alone","Which tool is suitable for measuring liquid volume?|Measuring jug|Thermometer|Stopwatch"],["Which property belongs to an individual grain of dry sand?|It generally keeps its shape|It always flows as a liquid|It has no mass","What happens when dry rice is poured?|Grains change position|All grains melt|Rice turns into water"],["Which condition generally helps ice melt faster, all else equal?|Warmer surroundings|A colder freezer|Removing all energy transfer","What state is water after ice has completely melted?|Liquid|Solid|Gas only"],["What normally happens to liquid water particles when it freezes?|They arrange into relatively fixed positions and vibrate|They vanish|They become a new element","Which change is the reverse of solidifying?|Melting|Grinding|Cutting"],["Why use ice cubes of the same starting size?|To make the comparison fairer|To ensure different results|To avoid recording time","If one cube melts in 5 minutes and another in 9 minutes, which melts faster?|The first cube|The second cube|Both at the same rate"],["Which process can be reversed by cooling melted water?|Melting|Tearing card|Breaking glass","Which statement about a change of state is correct?|The substance can remain the same|Particles must disappear|Water must turn into another element"]];
const SCIENCE_WRITTEN_ASSESSMENT=[["A toy figure made only of soft fabric cannot stand on its own. Explain how adding a rigid inner frame would help.","1 mark: rigid framework provides support. 1 mark: helps maintain shape or stand upright."],["A pupil points to the upper arm and thigh. Name the bone in each place.","1 mark: humerus in upper arm. 1 mark: femur in thigh."],["A cyclist wears a helmet. Name the bone that already protects the brain and explain why a helmet is still helpful.","1 mark: skull. 1 mark: helmet adds protection by reducing impact."],["A door hinge and a shoulder joint move differently. Describe one movement each can make.","1 mark: hinge bends/straightens around one main axis. 1 mark: shoulder moves in multiple directions."],["A pupil straightens a bent arm. Describe what the triceps and biceps do.","1 mark: triceps contracts. 1 mark: biceps relaxes."],["A pupil uses two card strips joined by a fastener to model an arm. Identify what the fastener represents and one limitation.","1 mark: joint. 1 mark: relevant limitation, e.g. lacks muscles, tissues or realistic joint structure."],["A whale lives in water and a worm lives on land. Which is a vertebrate and why?","1 mark: whale. 1 mark: it has a backbone."],["Compare the skeleton of a beetle with that of a cat. Give one similarity and one difference.","1 mark: both support/protect. 1 mark: beetle external; cat internal."],["A child finds another person's medicine. State two safe actions.","1 mark: do not take or share it. 1 mark: tell a trusted adult."],["One pupil coughs into a tissue and washes their hands. Explain how each action can help reduce the spread of infection.","1 mark: tissue helps contain droplets. 1 mark: washing removes germs from hands."],["A bicycle lamp glows and its casing warms. Identify two ways energy is transferred to the surroundings.","1 mark: light. 1 mark: heating."],["A moving skateboard slows down. Name its energy store linked to movement and describe how that store changes.","1 mark: kinetic. 1 mark: decreases."],["A cold spoon is placed in a warm bowl of soup. Describe the direction of energy transfer and what happens to the spoon's temperature.","1 mark: from soup to spoon. 1 mark: spoon warms."],["Two identical balls are released from different ramp heights. Explain why the higher ball may be moving faster at the bottom.","1 mark: higher ball starts with a larger gravitational store. 1 mark: more energy can transfer to kinetic store."],["A battery-powered toy plays music and gets warm. Identify its useful output and another output.","1 mark: sound. 1 mark: warming."],["A pupil changes ramp height and uses a different ball each time. Explain the problem and how to improve the test.","1 mark: two factors change, so comparison is not fair. 1 mark: use the same ball for all heights."],["A drum makes a sound when hit. Explain how sound reaches someone nearby.","1 mark: drum skin vibrates. 1 mark: vibrations transfer energy through air to the ear."],["Two identical cups cool for five minutes. Cup A loses 3°C and cup B loses 8°C. Which is better insulated and what evidence supports this?","1 mark: A. 1 mark: smaller temperature decrease in the same time."],["A toy car stops after rolling across a carpet. Explain why energy has not been destroyed.","1 mark: kinetic store decreases. 1 mark: energy transfers to thermal stores and/or sound in surroundings."],["A pupil repeats a measurement three times and gets 22 cm, 24 cm and 40 cm. Explain why the unusual result should not simply be deleted and suggest a next step.","1 mark: record actual evidence; unusual results may reveal a problem. 1 mark: repeat/check method or equipment."],["A school needs a container for water. Name a suitable material and explain one useful property.","1 mark: suitable material, e.g. plastic, glass or metal. 1 mark: relevant property, e.g. waterproof or rigid."],["A particle diagram uses large coloured circles. Explain two ways this is a model rather than a photograph.","1 mark: actual particles are much smaller. 1 mark: colours, scale or spacing are simplified/not directly observed."],["Explain why a metal cube keeps its shape when moved from a box to a plate, using particles.","1 mark: particles are close. 1 mark: they vibrate around fixed positions."],["A puddle spreads across a tray. Explain why water can flow using the particle model.","1 mark: liquid particles are close together. 1 mark: they can move past one another."],["A pupil pours 80 mL of water from a narrow cup into a wide cup without spilling. What happens to its volume and shape?","1 mark: volume remains approximately 80 mL. 1 mark: takes new container shape."],["A pupil says that dry sugar is a liquid because it pours. Correct the pupil using two scientific ideas.","1 mark: individual grains are solid and keep shape. 1 mark: grains can move past one another."],["A piece of ice melts on a plate. Name the change of state and describe the energy transfer.","1 mark: solid to liquid/melting. 1 mark: energy transfers into ice from warmer surroundings."],["Water is placed in a freezer. Name the change of state and explain what happens to particle movement.","1 mark: solidifying/freezing. 1 mark: particles move into relatively fixed positions and vibrate."],["Two identical ice cubes melt in 6 minutes and 12 minutes. Which melted faster? Explain one factor that should be kept the same in a fair test.","1 mark: 6-minute cube. 1 mark: equal starting size, same container or same start time."],["A pupil melts ice and then freezes the water. Explain why this demonstrates a reversible change.","1 mark: water becomes ice again. 1 mark: the substance remains water throughout."]];
SCIENCE_LESSONS.forEach((u,i)=>{SCIENCE_EXTRA_QUESTIONS[i].forEach((str,j)=>{const [q,...a]=str.split("|"),correct=(i+j+1)%3,v=a.shift();a.splice(correct,0,v);u.qs.push({q,a,correct,why:u.lesson});});u.writtenAssessment=SCIENCE_WRITTEN_ASSESSMENT[i];});
const SCIENCE_ASSESSMENTS=SCIENCE_UNITS.map(g=>{const us=g.lessons.map(id=>SCIENCE_LESSONS.find(u=>u.id===id));return {unit:g.id,title:g.title,qs:us.map(u=>u.assessmentQuestion),task:us[9].extension,guide:us[9].extensionModel};});
for(const g of SCIENCE_UNITS){
 const us=g.lessons.map(id=>SCIENCE_LESSONS.find(u=>u.id===id));
 for(const [i,u] of us.entries()){
  const q=v=>({prompt:v.q,a:v.a,correct:v.correct,why:v.why});
  TEACH_DECKS.push({id:u.id,title:u.title,subject:"Science",unit:g.title,number:i+1,term:g.term,goal:u.goal,concept:u.lesson,problem:u.example,steps:[u.lesson,u.example,u.model],recall:q(u.qs[0]),guided:q(u.qs[1]),misconception:"Use evidence, not guesses; label model results clearly.",task:u.challenge,answer:u.model,early:true,science:true,source:u});
 }
}
function scienceAddResources(catalog){
 const base=(g,id,title,type,description)=>({id,subject:"Science",topic:g.title,collection:g.title,term:g.term,halfTerm:g.term,level:"Green / red",type,minutes:type==="Assessment"?40:20,title,description,updated:"2026-12-16",curriculum:{status:"confirmed",unit:g.title,aim:description,lessons:g.lessons.map(id=>{const u=SCIENCE_LESSONS.find(x=>x.id===id);return {id,title:u.title,goal:u.goal};}),note:"Original supplementary Stage 4 practice."}});
 const question=q=>q.q+" "+q.a.map((a,i)=>String.fromCharCode(65+i)+". "+a).join("  ");
 for(const g of SCIENCE_UNITS){
  const us=g.lessons.map(id=>SCIENCE_LESSONS.find(u=>u.id===id));
  const guide=base(g,"guide-"+g.id+"-science",g.title+" · knowledge organiser","Knowledge organiser","Key ideas and examples for all ten lessons.");
  catalog.push({...guide,pages:[0,5].map(n=>({label:"Knowledge organiser · lessons "+(n+1)+"–"+(n+5),intro:"Read each key idea and discuss the example.",items:us.slice(n,n+5).map(u=>[u.title+": "+u.lesson+" Example: "+u.example,0])})),answers:[[],[]]});
  us.forEach((u,i)=>{
   catalog.push({...base(g,"worksheet-"+u.id,"Lesson "+(i+1)+" · "+u.title,"Worksheet pack",u.goal),guideId:guide.id,curriculum:{...guide.curriculum,lessons:[{id:u.id,title:u.title,goal:u.goal}]},pages:[{label:"Green · Knowledge and understanding",intro:u.lesson,items:u.qs.map(q=>[question(q),1])},{label:"Red · Apply and explain",intro:"Use scientific vocabulary. Practical idea: "+u.investigation,items:[[u.challenge,4],[u.extension,5]]}],answers:[u.qs.map((q,j)=>(j+1)+". "+q.a[q.correct]+". "+q.why),["1. "+u.model,"2. "+u.extensionModel]]});
  });
  const a=SCIENCE_ASSESSMENTS.find(x=>x.unit===g.id),pages=[],answers=[];
  for(const n of [0,5]){pages.push({label:"Section "+(n===0?"A":"B")+" · Knowledge",intro:"Choose one answer per question. Each question is worth 1 mark.",items:a.qs.slice(n,n+5).map(q=>[question(q),1,1])});answers.push(a.qs.slice(n,n+5).map((q,j)=>(j+1)+". [1 mark] "+q.a[q.correct]));}
  for(const n of [0,2,4,6,8]){pages.push({label:"Section "+String.fromCharCode(67+n/2)+" · Scientific explanations",intro:"Write a clear answer. Each response is worth 2 marks. Give two accurate details or explanations as requested.",items:us.slice(n,n+2).map(u=>[u.writtenAssessment[0],5,2])});answers.push(us.slice(n,n+2).map((u,j)=>(j+1)+". [2 marks] "+u.writtenAssessment[1]+" Accept equivalent answers."));}
  catalog.push({...base(g,"assessment-"+g.id+"-science",g.title+" · 30-mark assessment","Assessment","Independent assessment with 10 objective marks and 20 teacher-marked written marks."),level:"Independent",assessmentKind:"End-of-unit assessment",marks:30,guideId:guide.id,pages,answers});
 }
}
if(typeof RESOURCE_CATALOG!=="undefined")scienceAddResources(RESOURCE_CATALOG);
