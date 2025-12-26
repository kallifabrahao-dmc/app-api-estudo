import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

let bucket;

export const connectDatabase = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const db = mongoose.connection.db;

  bucket = new GridFSBucket(db, {
    bucketName: "audios",
  });

  console.log("MongoDB conectado");
};

export const getBucket = () => bucket;
