const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

const jokes = [
  {
    id: 1,
    joke: "Why did the scarecrow win an award?",
    punchline: "Because he was outstanding in his field.",
  },
  {
    id: 2,
    joke: "Why did the bicycle fall over?",
    punchline: "Because it was two-tired.",
  },
  {
    id: 3,
    joke: "What do you call fake spaghetti?",
    punchline: "An impasta.",
  },
];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/v1/random-joke", (req, res) => {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  res.json(jokes[randomIndex]);
});

app.listen(port, () => {
  console.log(`Joke API is running at http://localhost:${port}`);
});
