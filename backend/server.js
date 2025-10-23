import express from "express";
import { MongoClient } from "mongodb";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());

const port = process.env.PORT || 3000;
const client = new MongoClient(process.env.MONGO_URI);

app.get("/posts", async (req, res) => {
  try {
    await client.connect();
    const db = client.db("news_db");
    const posts = await db.collection("idnes").find().limit(20).toArray();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    await client.close();
  }
});

app.listen(port, "0.0.0.0", () => console.log(`Server běží na http://0.0.0.0:${port}`));
