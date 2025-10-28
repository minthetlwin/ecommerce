import express from "express";
import { db } from "./db.js";
import { users } from "./schema.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend connected with Supabase via Drizzle ORM 🚀");
});

app.post("/add-user", async (req, res) => {
  const { name, email, password } = req.body;

  await db.insert(users).values({ name, email, password });
  res.json({ message: "✅ User added successfully!" });
});

app.get("/users", async (req, res) => {
  const allUsers = await db.select().from(users);
  res.json(allUsers);
});

app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT || 5000}`)
);
