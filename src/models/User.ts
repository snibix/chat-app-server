import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true, select: false },
    isOnline: { type: Boolean },
    avatar: { type: String },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
