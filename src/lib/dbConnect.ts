import UserModel from "@/model/user";
import mongoose from "mongoose";

type connectionObject = {
  isConnected?: number;
};
const connection: connectionObject = {};
const connectToDb = async (): Promise<void> => {
  if (connection.isConnected) {
    console.log("Mongodb allready connected!");
    return;
  }
  try {
    const db = await mongoose.connect(process.env.MONGODB_URL || "", {});
    connection.isConnected = db.connections[0].readyState;
    // console.log(db, "db");
    // if (process.env.NODE_DEV_ENV === "development") {
    //   await UserModel.syncIndexes();
    //   console.log("🧩 User model indexes synchronized with schema");
    // }
  } catch (err) {
    console.log("MongoDB connection failed!", err);
    process.exit(1);
  }
};
export default connectToDb;
