import { openDb } from "../../lib/db";

export default async function handler(req, res) {
  const db = await openDb();
  const { id } = req.query;
  await db.run("DELETE FROM todos WHERE id = ?", [id]);
  res.json({ message: "Todo deleted!" });
}