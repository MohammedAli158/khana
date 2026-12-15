// Program 15 (backend): REST service for full CRUD (create, read, update, delete) on MongoDB.

const express = require("express");
const cors = require("cors");
const multer = require("multer"); // handles file uploads
const { MongoClient, ObjectId } = require("mongodb");
const app = express();
const PORT = 8080;

// Replace these placeholders with your own values.
const MONGODB_URI = "PLACEHOLDER_MONGODB_URI";
const DATABASE_NAME = "PLACEHOLDER_DATABASE_NAME";
const COLLECTION_NAME = "PLACEHOLDER_COLLECTION_NAME";

const upload = multer({ dest: "uploads/" }); // uploaded files go to uploads/

app.use(cors());
app.use(express.json());

// Helper: open the collection, run a callback, then always close the client.
async function withCollection(callback) {
  if (MONGODB_URI === "PLACEHOLDER_MONGODB_URI") {
    throw new Error("Replace PLACEHOLDER_MONGODB_URI in index.js.");
  }
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  try {
    return await callback(client.db(DATABASE_NAME).collection(COLLECTION_NAME));
  } finally {
    await client.close();
  }
}

// READ: get every record.
app.get("/retrieve", async (req, res) => {
  try {
    const documents = await withCollection(collection => collection.find({}).toArray());
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE: insert one record (optionally with an uploaded file).
app.post("/insert", upload.single("file"), async (req, res) => {
  try {
    const document = {
      title: req.body.title || "PLACEHOLDER_TITLE",
      description: req.body.description || "PLACEHOLDER_DESCRIPTION"
    };
    if (req.file) document.uploadedFileName = req.file.filename;

    const result = await withCollection(collection => collection.insertOne(document));
    res.status(201).json({ message: "Record inserted.", insertedId: result.insertedId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE: change one record by its id.
app.put("/update/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid record id." });
    }

    // Only update the fields that were actually sent.
    const update = {};
    if (typeof req.body.title === "string") update.title = req.body.title;
    if (typeof req.body.description === "string") update.description = req.body.description;

    const result = await withCollection(collection =>
      collection.updateOne({ _id: new ObjectId(req.params.id) }, { $set: update })
    );
    res.json({ message: "Update operation completed.", matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE: remove one record by its id.
app.delete("/delete/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid record id." });
    }

    const result = await withCollection(collection =>
      collection.deleteOne({ _id: new ObjectId(req.params.id) })
    );
    res.json({ message: "Delete operation completed.", deletedCount: result.deletedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`CRUD REST service running at http://localhost:${PORT}`));
