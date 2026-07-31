import mongoose, { Model } from "mongoose";
import type { IUser } from "../../common/types/interface.types.js";
import { Gender, Status, Role } from "../common/types/enum.types.ts"; 

const userSchema = new mongoose.Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "First name must be at least 3 characters long"],
      maxLength: [50, "First name must be less than 50 characters long"],
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "Last name must be at least 3 characters long"],
      maxLength: [50, "Last name must be less than 50 characters long"],
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: {
        name: "email_unique",
        unique: true,
      },
    },

    password: {
      type: String,
      required: true,
      select: false, // عشان الباسورد ميرجعش مع أي query عادي
    },

   

    gender: {
      type: String,
      enum: Object.values(Gender),
    },

    status: {
      type: String,
      enum: Object.values(Status),
      default: Status.Active,
    },

    phonenum: { type: String },
  },
  {
    toJSON: { getters: true, virtuals: true },
    toObject: { getters: true, virtuals: true },
    timestamps: true,
  }
);

userSchema.virtual("fullName").get(function () {
  return this.firstName + " " + this.lastName;
});

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;