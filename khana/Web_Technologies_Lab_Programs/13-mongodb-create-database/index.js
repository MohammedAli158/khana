// Program 13: create a MongoDB database and its collections using Node.js.

const { MongoClient } = require("mongodb");

// Replace these placeholders with your own values before running.
const MONGODB_URI = "PLACEHOLDER_MONGODB_URI";
const DATABASE_NAME = "PLACEHOLDER_DATABASE_NAME";

async function main() {
  // Stop early if the connection string was not replaced.
  if (MONGODB_URI === "PLACEHOLDER_MONGODB_URI") {
    throw new Error("Replace PLACEHOLDER_MONGODB_URI with your MongoDB connection string before running.");
  }

  const client = new MongoClient(MONGODB_URI);
  try {
    await client.connect(); // connect to the MongoDB server

    const database = client.db(DATABASE_NAME); // select (or create) the database

    // Create the collections inside the database.
    await database.createCollection("PLACEHOLDER_COLLECTION_1");
    await database.createCollection("PLACEHOLDER_COLLECTION_2");

    console.log("Database selected and collections created.");
    console.log("Collections:", await database.listCollections().toArray());
  } finally {
    await client.close(); // always close the connection
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
