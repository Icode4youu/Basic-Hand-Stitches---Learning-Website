// Game level content for the Basic Hand Stitches module.
// Level types:
//   'wordquest'  – type the correct term for each clue
//   'match'      – match stitch names to descriptions
//   'sequence'   – arrange steps in order (plus MCQ items)
//   'mcq'        – multiple choice questions
//   'truefalse'  – true/false statements
//   'final'      – mixed final assessment

const STITCH_OPTIONS = ['Running Stitch', 'Backstitch', 'Basting Stitch', 'Blanket Stitch', 'Slip Stitch']

export const levels = [
  {
    id: 1,
    type: 'wordscape',
    title: 'Word Quest',
    badge: 'Word Explorer',
    description: 'Read each clue carefully and tap the letters to spell the correct sewing term.',
    pointsPerCorrect: 10,
    items: [
      { clue: 'What is the process of joining two pieces of fabric using a needle and thread?', answer: 'Sewing' },
      { clue: 'What tool is used to sew fabric by hand?', answer: 'Needle' },
      { clue: 'What material is used to create stitches?', answer: 'Thread' },
      { clue: 'What stitch is commonly used for temporary sewing?', answer: 'Basting stitch' },
      { clue: 'What stitch consists of small, even stitches that go in and out of the fabric?', answer: 'Running stitch' },
      { clue: 'What stitch is used to create a strong and durable seam?', answer: 'Backstitch' },
      { clue: 'What tool is used to measure fabric?', answer: 'Tape measure' },
      { clue: 'What tool protects the finger while sewing?', answer: 'Thimble' },
    ],
  },
  {
    id: 2,
    type: 'match',
    title: 'Stitch Pattern Match',
    badge: 'Stitch Matcher',
    description: 'Match each type of hand stitch with its correct description.',
    pointsPerCorrect: 5,
    left: STITCH_OPTIONS,
    right: [
      { key: 'A', text: 'A temporary stitch used to hold fabric pieces together.' },
      { key: 'B', text: 'A stitch commonly used to join fabric securely with overlapping stitches.' },
      { key: 'C', text: 'A stitch that creates loops along the edge of the fabric.' },
      { key: 'D', text: 'A stitch designed to make nearly invisible stitches when joining folded fabric edges.' },
      { key: 'E', text: 'A simple stitch made by passing the needle in and out of the fabric.' },
    ],
    // answers map left index -> right key
    answers: { 0: 'E', 1: 'B', 2: 'A', 3: 'C', 4: 'D' },
  },
  {
    id: 3,
    type: 'sequence',
    title: 'Step-by-Step Builder',
    badge: 'Step Master',
    description: 'Arrange the steps in their correct order, then answer the final question.',
    pointsPerCorrect: 10,
    items: [
      {
        kind: 'order',
        prompt: 'Arrange the steps in threading a needle.',
        steps: [
          "Pull the thread through the needle's eye.",
          'Cut an appropriate length of thread.',
          "Insert the end of the thread into the needle's eye.",
          'Tie a knot at the end of the thread.',
        ],
        correct: [1, 2, 0, 3], // B – C – A – D
        explanation: 'Cut the thread first, insert it through the eye, pull it through, then knot the end.',
      },
      {
        kind: 'order',
        prompt: 'Arrange the steps in preparing materials for hand sewing.',
        steps: [
          'Prepare the needle and thread.',
          'Gather the necessary sewing materials.',
          'Check the fabric and identify the area to be sewn.',
          'Measure and mark the fabric if necessary.',
        ],
        correct: [1, 2, 3, 0], // B – C – D – A
        explanation: 'Gather materials, check the fabric, measure and mark, then prepare needle and thread.',
      },
      {
        kind: 'mcq',
        prompt: 'What should you do after threading the needle?',
        options: [
          'Begin sewing immediately without checking the thread.',
          'Secure the thread with a knot before stitching.',
          'Cut the fabric into smaller pieces.',
          'Remove the needle from the thread.',
        ],
        answer: 1,
        explanation: 'Always secure the thread with a knot so it does not slip out of the fabric.',
      },
    ],
  },
  {
    id: 4,
    type: 'mcq',
    title: 'Stitch Detective',
    badge: 'Stitch Detective',
    description: 'Examine each description and identify the correct type of hand stitch.',
    pointsPerCorrect: 10,
    showIllustration: true,
    items: [
      {
        prompt: 'Identify the stitch with evenly spaced stitches that alternate above and below the fabric.',
        illustration: 'running',
        options: ['Backstitch', 'Running Stitch', 'Blanket Stitch', 'Slip Stitch'],
        answer: 1,
        explanation: 'The running stitch alternates above and below the fabric in even spaces.',
      },
      {
        prompt: 'Identify the stitch characterized by a series of loops along the edge of the fabric.',
        illustration: 'blanket',
        options: ['Blanket Stitch', 'Running Stitch', 'Basting Stitch', 'Backstitch'],
        answer: 0,
        explanation: 'The blanket stitch forms loops along the fabric edge.',
      },
      {
        prompt: 'Which stitch is commonly used to create a strong seam?',
        illustration: 'backstitch',
        options: ['Running Stitch', 'Backstitch', 'Basting Stitch', 'Slip Stitch'],
        answer: 1,
        explanation: 'The backstitch overlaps stitches to form a strong, durable seam.',
      },
      {
        prompt: 'Which stitch is commonly used to temporarily hold two pieces of fabric together?',
        illustration: 'basting',
        options: ['Basting Stitch', 'Blanket Stitch', 'Slip Stitch', 'Backstitch'],
        answer: 0,
        explanation: 'The basting stitch is a temporary stitch that is removed after permanent sewing.',
      },
    ],
  },
  {
    id: 5,
    type: 'mcq',
    title: 'Fill in the Stitch',
    badge: 'Word Completer',
    description: 'Complete each sentence by selecting the correct missing word.',
    pointsPerCorrect: 10,
    items: [
      {
        prompt: 'A ______ stitch is commonly used for temporary sewing.',
        options: ['Basting', 'Blanket', 'Back', 'Slip'],
        answer: 0,
        explanation: 'A basting stitch is used for temporary sewing.',
      },
      {
        prompt: 'The ______ stitch is known for its strength and durability.',
        options: ['Running', 'Backstitch', 'Basting', 'Slip'],
        answer: 1,
        explanation: 'The backstitch is the strongest basic hand stitch.',
      },
      {
        prompt: 'A ______ is used to protect the finger while sewing.',
        options: ['Scissors', 'Ruler', 'Thimble', 'Tape measure'],
        answer: 2,
        explanation: 'A thimble protects your finger while pushing the needle.',
      },
      {
        prompt: 'The ______ stitch is commonly used for creating nearly invisible stitches when finishing a hem.',
        options: ['Slip', 'Running', 'Blanket', 'Basting'],
        answer: 0,
        explanation: 'The slip stitch hides inside the fold for nearly invisible hems.',
      },
      {
        prompt: 'A sewing ______ is used to hold and organize needles.',
        options: ['Pin cushion', 'Thimble', 'Ruler', 'Seam ripper'],
        answer: 0,
        explanation: 'A pin cushion holds and organizes needles and pins.',
      },
    ],
  },
  {
    id: 6,
    type: 'truefalse',
    title: 'True or False Challenge',
    badge: 'Truth Checker',
    description: 'Read each statement and decide whether it is TRUE or FALSE.',
    pointsPerCorrect: 10,
    items: [
      { statement: 'A running stitch is one of the simplest hand stitches.', answer: true, explanation: 'True — it is usually the first stitch beginners learn.' },
      { statement: 'A basting stitch is mainly used for permanent decorative sewing.', answer: false, explanation: 'False — basting is temporary, not permanent or decorative.' },
      { statement: 'A backstitch creates a strong seam.', answer: true, explanation: 'True — its overlapping stitches form a strong seam.' },
      { statement: 'A thimble helps protect the finger while sewing.', answer: true, explanation: 'True — it shields your finger from the needle.' },
      { statement: 'Scissors are used to measure fabric.', answer: false, explanation: 'False — scissors cut fabric; a tape measure measures it.' },
      { statement: 'A blanket stitch can be used to finish fabric edges.', answer: true, explanation: 'True — it finishes edges and prevents fraying.' },
      { statement: 'A needle is used to cut fabric.', answer: false, explanation: 'False — needles sew; scissors cut.' },
      { statement: 'Proper preparation of sewing materials helps make sewing easier.', answer: true, explanation: 'True — good preparation prevents problems while sewing.' },
      { statement: 'Slip stitches are commonly used for invisible hemming.', answer: true, explanation: 'True — the thread hides inside the fabric fold.' },
      { statement: 'Sewing tools should be handled carefully and stored properly.', answer: true, explanation: 'True — needles and scissors are sharp; store them safely.' },
    ],
  },
  {
    id: 7,
    type: 'mcq',
    title: 'Error Hunter',
    badge: 'Error Hunter',
    description: 'Read each situation, find the mistake, and choose the correct action.',
    pointsPerCorrect: 10,
    items: [
      {
        prompt: 'Maria uses a basting stitch but expects it to create a strong permanent seam. What is Maria\'s mistake?',
        options: [
          'She selected a temporary stitch for a permanent seam.',
          'She used a needle.',
          'She prepared her fabric.',
          'She used thread.',
        ],
        answer: 0,
        explanation: 'Basting is temporary — a backstitch would create the strong permanent seam she needs.',
      },
      {
        prompt: 'John\'s stitches are too far apart, making the result uneven. What should John do?',
        options: [
          'Make the stitches more consistent and evenly spaced.',
          'Stop using thread.',
          'Remove the needle.',
          'Cut the fabric.',
        ],
        answer: 0,
        explanation: 'Even, consistently spaced stitches give a neat result.',
      },
      {
        prompt: 'Anna forgets to secure the thread before beginning her work. What should she do?',
        options: [
          'Continue sewing without securing the thread.',
          'Secure the thread with a knot before starting.',
          'Remove the fabric.',
          'Replace the scissors.',
        ],
        answer: 1,
        explanation: 'A knot keeps the thread from pulling through the fabric.',
      },
      {
        prompt: 'Peter uses a running stitch when he needs a strong seam. Which stitch should he use instead?',
        options: ['Basting Stitch', 'Backstitch', 'Running Stitch', 'Slip Stitch'],
        answer: 1,
        explanation: 'Backstitch is the strongest basic hand stitch for seams.',
      },
    ],
  },
  {
    id: 8,
    type: 'mcq',
    title: 'Stitching Challenge',
    badge: 'Sewing Apprentice',
    description: 'Choose the appropriate stitch for each real sewing situation.',
    pointsPerCorrect: 10,
    items: [
      {
        prompt: 'You need to temporarily hold two pieces of fabric together before permanently sewing them. Which stitch?',
        options: ['Backstitch', 'Basting Stitch', 'Blanket Stitch', 'Slip Stitch'],
        answer: 1,
        explanation: 'Basting stitch holds fabric temporarily and is easy to remove.',
      },
      {
        prompt: 'You are asked to create a strong seam between two pieces of fabric. Which stitch is most appropriate?',
        options: ['Backstitch', 'Running Stitch', 'Slip Stitch', 'Blanket Stitch'],
        answer: 0,
        explanation: 'Backstitch creates the strongest seam of the basic stitches.',
      },
      {
        prompt: 'You need to finish a folded fabric edge using stitches that are nearly invisible from the outside. Which stitch?',
        options: ['Basting Stitch', 'Blanket Stitch', 'Slip Stitch', 'Running Stitch'],
        answer: 2,
        explanation: 'Slip stitch hides inside the fold for an invisible finish.',
      },
      {
        prompt: 'You are assigned to create a decorative edge finish on a piece of fabric. Which stitch is appropriate?',
        options: ['Blanket Stitch', 'Basting Stitch', 'Running Stitch', 'Backstitch'],
        answer: 0,
        explanation: 'Blanket stitch creates a decorative looped edge finish.',
      },
    ],
  },
  {
    id: 9,
    type: 'mcq',
    title: 'Mystery Stitch',
    badge: 'Mystery Solver',
    description: 'Read the clues carefully and guess the correct hand stitch.',
    pointsPerCorrect: 10,
    items: [
      {
        prompt: '"I am one of the simplest hand stitches. My pattern goes in and out of the fabric. Who am I?"',
        options: STITCH_OPTIONS,
        answer: 0,
        explanation: 'Running stitch — simple in-and-out stitches.',
      },
      {
        prompt: '"I am used when a strong and durable seam is needed. My stitches overlap into a secure line. Who am I?"',
        options: STITCH_OPTIONS,
        answer: 1,
        explanation: 'Backstitch — overlapping stitches form a strong line.',
      },
      {
        prompt: '"I am a temporary stitch used to hold fabric pieces together before permanent sewing. Who am I?"',
        options: STITCH_OPTIONS,
        answer: 2,
        explanation: 'Basting stitch — temporary and easy to remove.',
      },
      {
        prompt: '"I create loops along the edge of the fabric and can be used for decorative edging. Who am I?"',
        options: STITCH_OPTIONS,
        answer: 3,
        explanation: 'Blanket stitch — looped stitches along the edge.',
      },
      {
        prompt: '"I am used for hemming and create nearly invisible stitches on the outside. Who am I?"',
        options: STITCH_OPTIONS,
        answer: 4,
        explanation: 'Slip stitch — hidden inside the fold.',
      },
    ],
  },
  {
    id: 10,
    type: 'final',
    title: 'Stitch Master Challenge',
    badge: 'Stitch Master',
    description: 'The final boss! A mix of multiple choice, identification, and sequencing.',
    pointsPerCorrect: 10,
    parts: [
      {
        label: 'Part A – Multiple Choice',
        kind: 'mcq',
        items: [
          {
            prompt: 'Which stitch is commonly used for temporary sewing?',
            options: ['Backstitch', 'Basting Stitch', 'Blanket Stitch', 'Slip Stitch'],
            answer: 1,
            explanation: 'Basting stitch is the temporary stitch.',
          },
          {
            prompt: 'Which stitch is best known for creating a strong seam?',
            options: ['Backstitch', 'Running Stitch', 'Basting Stitch', 'Slip Stitch'],
            answer: 0,
            explanation: 'Backstitch creates the strongest seam.',
          },
          {
            prompt: 'Which tool protects the finger during sewing?',
            options: ['Scissors', 'Needle', 'Thimble', 'Ruler'],
            answer: 2,
            explanation: 'The thimble protects your finger.',
          },
          {
            prompt: 'Which stitch is commonly used for finishing fabric edges with loops?',
            options: ['Running Stitch', 'Blanket Stitch', 'Basting Stitch', 'Slip Stitch'],
            answer: 1,
            explanation: 'Blanket stitch finishes edges with loops.',
          },
          {
            prompt: 'What should be done before beginning a hand-sewing activity?',
            options: [
              'Prepare the materials.',
              'Throw away the thread.',
              'Ignore the fabric measurements.',
              'Start sewing without preparation.',
            ],
            answer: 0,
            explanation: 'Proper preparation makes sewing easier and safer.',
          },
        ],
      },
      {
        label: 'Part B – Identification',
        kind: 'wordquest',
        items: [
          {
            clue: 'Identify the stitch that consists of evenly spaced stitches going in and out of the fabric.',
            answer: 'running stitch',
            accept: ['running stitch', 'running'],
          },
          {
            clue: 'Identify the stitch used for nearly invisible hemming.',
            answer: 'slip stitch',
            accept: ['slip stitch', 'slip'],
          },
          {
            clue: 'Identify the tool used to cut thread and fabric.',
            answer: 'scissors',
            accept: ['scissors', 'scissor', 'a scissors', 'pair of scissors'],
          },
        ],
      },
      {
        label: 'Part C – Sequencing',
        kind: 'sequence',
        items: [
          {
            kind: 'order',
            prompt: 'Arrange the steps in threading a needle.',
            steps: [
              'Secure the thread with a knot.',
              'Cut an appropriate length of thread.',
              "Insert the thread through the needle's eye.",
              'Pull the thread through the eye.',
            ],
            correct: [1, 2, 3, 0], // B – C – D – A
            explanation: 'Cut, insert through the eye, pull through, then knot.',
          },
        ],
      },
      {
        label: 'Part D – Situational',
        kind: 'mcq',
        items: [
          {
            prompt:
              'You need to temporarily attach two pieces of fabric before completing the permanent seam. What stitch will you use and why?',
            options: [
              'Backstitch — because it is the strongest stitch',
              'Basting Stitch — because it temporarily holds fabric pieces together',
              'Blanket Stitch — because it creates decorative loops',
              'Slip Stitch — because it is invisible from the outside',
            ],
            answer: 1,
            explanation:
              'Basting stitch temporarily holds fabric together and is removed after the permanent seam.',
          },
        ],
      },
    ],
  },
]

export const PASS_PERCENT = 80

export function getLevel(id) {
  return levels.find((l) => l.id === Number(id))
}
