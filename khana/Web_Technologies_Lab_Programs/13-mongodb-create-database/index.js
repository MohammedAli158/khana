const { MongoClient } = require("mongodb");

const MONGODB_URI = "PLACEHOLDER_MONGODB_URI";
const DATABASE_NAME = "PLACEHOLDER_DATABASE_NAME";

async function main() {
  if (MONGODB_URI === "PLACEHOLDER_MONGODB_URI") {
    throw new Error("Replace PLACEHOLDER_MONGODB_URI with your MongoDB connection string before running.");
  }
  const client = new MongoClient(MONGODB_URI);
  try {
    await client.connect();
    const database = client.db(DATABASE_NAME);
    await database.createCollection("PLACEHOLDER_COLLECTION_1");
    await database.createCollection("PLACEHOLDER_COLLECTION_2");
    console.log("Database selected and collections created.");
    console.log("Collections:", await database.listCollections().toArray());
  } finally {
    await client.close();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
