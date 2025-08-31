import { openDb } from "../../lib/db";

export default async function handler(req, res) {
  const db = await openDb();
  await db.exec("CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY, text TEXT)");

  if (req.method === "GET") {
    const todos = await db.all("SELECT * FROM todos");
    res.json(todos);
  }

  if (req.method === "POST") {
    const { text } = req.body;
    await db.run("INSERT INTO todos (text) VALUES (?)", [text]);
    res.json({ message: "Todo added!" });
  }
}