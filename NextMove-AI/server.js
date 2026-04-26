const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = "AIzaSyDzbwD0xkE6Q8lExGwkF0bicY9c3m3ewMg";

app.post("/ask-ai", async (req, res) => {

  const userTasks = req.body.tasks;


  try {


function chooseBestTask(tasks) {

  const priorityWords = [
    "urgent", "submit", "deadline",
    "exam", "assignment", "project",
    "meeting", "important"
  ];

  // score each task
  const scoredTasks = tasks.map(task => {

    let score = 0;
    const lower = task.toLowerCase();

    // priority keywords
    priorityWords.forEach(word => {
      if (lower.includes(word)) score += 3;
    });

    // shorter tasks easier → small boost
    if (task.length < 25) score += 1;

    // randomness (makes AI feel real)
    score += Math.random() * 2;

    return { task, score };
  });

  // sort by score
  scoredTasks.sort((a, b) => b.score - a.score);

  return scoredTasks[0].task;
}


// choose task
const bestTask = chooseBestTask(userTasks);

// different explanations (AI variation)
const reasons = [
  "This task appears time-sensitive and should be prioritized.",
  "Completing this first reduces overall workload stress.",
  "This task creates momentum for remaining activities.",
  "It has higher urgency compared to other tasks.",
  "Finishing this early improves productivity flow."
];

const randomReason =
  reasons[Math.floor(Math.random() * reasons.length)];

const aiReply = `
✅ Recommended Next Task:
${bestTask}

💡 Reason:
${randomReason}
`;

  res.json({ reply: aiReply });

} catch (error) {
  res.json({ reply: "AI failed. Try again." });
 
  }
});

app.get("/", (req, res) => {
  res.send("✅ AI Server Running");
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);