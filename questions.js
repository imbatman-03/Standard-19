// STANDARD 19 — question bank
// To add a new section, copy a whole { id, title, questions } block.
// "answer" is the position of the correct option: 0 = A, 1 = B, 2 = C, 3 = D
// "explanation" and "image" are optional.

const SECTIONS = [
  {
    id: "section-1",
    title: "Section 1",
    questions: [
      {
        q: "Which vitamin deficiency causes scurvy?",
        options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
        answer: 2,
        explanation: "Vitamin C is required for hydroxylation of proline and lysine in collagen synthesis."
      },
      {
        q: "Which cranial nerve supplies the lateral rectus muscle?",
        options: ["Oculomotor", "Trochlear", "Trigeminal", "Abducens"],
        answer: 3,
        explanation: "LR6: lateral rectus is supplied by the 6th cranial nerve."
      },
      {
        q: "What is the drug of choice for anaphylaxis?",
        options: ["IM adrenaline", "IV hydrocortisone", "Oral cetirizine", "IV atropine"],
        answer: 0,
        explanation: "Intramuscular adrenaline in the anterolateral thigh is first line."
      }
    ]
  }
];