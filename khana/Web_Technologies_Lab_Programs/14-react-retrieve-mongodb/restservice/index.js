// Program 14 (backend): REST endpoint that returns all documents from MongoDB.

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const app = express();
const PORT = 8080;

// Replace these placeholders with your own values.
const MONGODB_URI = "PLACEHOLDER_MONGODB_URI";
const DATABASE_NAME = "PLACEHOLDER_DATABASE_NAME";
const COLLECTION_NAME = "PLACEHOLDER_COLLECTION_NAME";

app.use(cors());
app.use(express.json());

// GET /retrieve -> read every document in the collection.
app.get("/retrieve", async (req, res) => {
  if (MONGODB_URI === "PLACEHOLDER_MONGODB_URI") {
    return res.status(500).json({ error: "Replace PLACEHOLDER_MONGODB_URI in index.js." });
  }

  const client = new MongoClient(MONGODB_URI);
  try {
    await client.connect();
    const documents = await client
      .db(DATABASE_NAME)
      .collection(COLLECTION_NAME)
      .find({})       // empty filter = all documents
      .toArray();     // convert the cursor to an array
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Database retrieval failed." });
  } finally {
    await client.close();
  }
});

app.listen(PORT, () => console.log(`REST service running at http://localhost:${PORT}`));
