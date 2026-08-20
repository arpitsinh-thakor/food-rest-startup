const dns = require("dns");
dns.setServers(["8.8.8.8"]);

import mongoose from "mongoose";

const MONGODB_URI = process.env.NEXT_PUBLIC_MONGODB_URI;
if (!MONGODB_URI) {throw new Error("Please define the MONGODB_URI environment variable.");}

let cached = global.mongoose || { conn: null, promise: null };
const opts = { bufferCommands: false };

if (!global.mongoose) {
  global.mongoose = cached;
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {

    cached.promise = mongoose.connect(MONGODB_URI, opts)
    console.log(cached.promise);
    cached.conn = await cached.promise
                            .then((mongoose) => {
                                console.log("MongoDB connected successfully");
                                return mongoose;
                            })
                            .catch((err) => {
                                console.error("MongoDB connection error:", err);
                                throw err;
                            });

  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;

