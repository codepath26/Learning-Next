import mongoose from "mongoose";

type Todo = {
  id: number;
  text: string;
};

import { Document, Schema } from "mongoose";
export interface User extends Document {
  username: string;
  email: string;
  password: string;
  todos: Todo[];
}
const TodoSchema = new Schema<Todo>({
  id: { type: Number, required: true },
  text: { type: String, required: true },
});

const UserSchema: Schema<User> = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    match: [
      /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
      "Please use a valid email address",
    ],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  todos: {
    type: [TodoSchema],
  },
});

const UserModel =
  (mongoose.models.User as mongoose.Model<User>) ||
  mongoose.model("User", UserSchema);

export default UserModel;
