import mongoose, { Schema, Document, Model } from "mongoose";
import { ROLES, USER_ROLES, type Role } from "@/constants/roles.js";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  role: Role;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },

    phone: {
      type: String,
      required: false,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // IMPORTANT: Never return password by default
    },

    role: {
      type: String,
      enum: USER_ROLES,
      default: ROLES.MANAGER,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// `select: false` only hides the password from query results by default -
// it does not strip it from a document instance returned straight out of
// .create()/.save(). This transform guarantees the hash never serializes
// out of res.json(), regardless of which code path produced the document.
userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete (ret as { password?: string }).password;
    return ret;
  },
});

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);
