import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// dns.setServers(["8.8.8.8"]);

const uri =
  "mongodb+srv://arpit:arpit@cluster0.8u17nuz.mongodb.net/food-rest-startup?retryWrites=true&w=majority";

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