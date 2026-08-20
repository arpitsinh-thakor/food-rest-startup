import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const MONGODB_URI = process.env.NEXT_PUBLIC_MONGODB_URI;
if (!MONGODB_URI) {throw new Error("Please define the MONGODB_URI environment variable.");}


const uri = MONGODB_URI;

const client = new MongoClient(uri);

async function test() {
  try {
    await client.connect();

    console.log("✅ Connected!");

    const db = client.db("food-rest-startup");

    await db.collection("test").insertOne({
      message: "Test successful",
      createdAt: new Date()
    });

    console.log("✅ Database/write successful!");
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
  }
}

test();