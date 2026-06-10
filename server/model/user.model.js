
import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    github: {
      id: { type: String, required: true, unique: true },
      username: String,
      avatarUrl: String,
      profileUrl: String,
      accessToken: { type: String, required: true },
      scope: String,
    },

    email: String,
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);
export default User





