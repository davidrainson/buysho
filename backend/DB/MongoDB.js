import mongoose from "mongoose";

const mongoDB = async () => {
  const conn = await mongoose.connect(process.env.MONGODB_URI,{
      serverSelectionTimeoutMS: 10000,
    });
  console.log(`MongoDB Connected ${conn.connection.host}`);
};

export default mongoDB;
