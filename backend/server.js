import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// ✅ Enable CORS so frontend can talk to backend
app.use(cors());
app.use(express.json());

// ✅ Simple API route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from ssl app backend here in india!" });
});

app.post("/api/send", (req, res) => {
  const { name } = req.body;
  res.json({ reply: `Hello, ${name}!` });
});


app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
