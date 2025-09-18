
export const dummyUser = {
  id: "1",
  name: "John Doe",
};

export const dummyInterviews = [
  {
    id: "1",
    role: "Software Engineer",
    type: "Technical",
    techstack: ["React", "Node.js", "TypeScript"],
    createdAt: new Date(),
    questions: [
      {
        question: "What is the difference between `let` and `const` in JavaScript?",
        answer: "...",
      },
      {
        question: "What are React Hooks?",
        answer: "...",
      },
    ],
  },
  {
    id: "2",
    role: "Product Manager",
    type: "Behavioral",
    techstack: ["Jira", "Confluence"],
    createdAt: new Date(),
    questions: [
      {
        question: "Tell me about a time you had to deal with a difficult stakeholder.",
        answer: "...",
      },
      {
        question: "How do you prioritize features?",
        answer: "...",
      },
    ],
  },
];

export const dummyFeedback = {
  id: "1",
  interviewId: "1",
  userId: "1",
  totalScore: 85,
  finalAssessment: "Overall, a strong performance. The candidate demonstrated a good understanding of the technical concepts and was able to communicate their ideas clearly. There are some areas for improvement, particularly in system design, but with some more experience, they will be a great asset to any team.",
  categoryScores: [
    {
      name: "Technical Knowledge",
      score: 90,
      comment: "Excellent understanding of core concepts.",
    },
    {
      name: "Communication",
      score: 80,
      comment: "Clear and concise, but could be more proactive in asking clarifying questions.",
    },
    {
      name: "Problem Solving",
      score: 85,
      comment: "Good, but could have explored alternative solutions.",
    },
  ],
  strengths: [
    "Strong technical knowledge.",
    "Clear communication.",
    "Good problem-solving skills.",
  ],
  areasForImprovement: [
    "System design.",
    "Proactively asking clarifying questions.",
    "Exploring alternative solutions.",
  ],
  createdAt: new Date(),
};
