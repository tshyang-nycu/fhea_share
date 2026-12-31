/* ===== Live poll settings: edit this file only ===== */
const POLL = {
  // Apps Script Web App URL (ends with /exec). Leave "" to try the pages in demo mode with fake votes.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbw7eZoYcPTsp8-PqzOQl3gJcB5qzUzKOJaG43Y7FjG54jfwCuVHYGSb5euvuUigq9zVBg/exec",

  // Public address of the voting page (index.html) for the QR code. Leave "" to work it out automatically.
  VOTE_URL: "https://tshyang-nycu.github.io/fhea_share/",

  title: "Live poll",

  // Question types: "choice" (pick one), "scale" (1–5), "words" (short text → word cloud)
  // Add more questions by copying a block. Each id must be different.
  questions: [
    { id: "q1", type: "choice",
      text: "What is the meaning of “A3: Assess and give feedback for learning”. What does A3 really mean?",
      options: [
        "The instructor cannot effectively assess students' performance.",
        "The changes cannot promote students' participation in class.",
        "It is about whether students can act on the instructor's feedback and make changes once they receive it."
      ] },
        { id: "q1", type: "choice",
      text: "It reads as a strong write-up that covers all the required components. However, I misunderstood the true meaning of “A3: Assess and give feedback for learning”. What does A3 really mean?",
      options: [
        "The instructor cannot effectively assess students' performance.",
        "The changes cannot promote students' participation in class.",
        "It is about whether students can act on the instructor's feedback and make changes once they receive it."
      ] }
  ]
};
