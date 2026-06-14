import mongoose, { Model } from "mongoose";
import type { IUser } from "../../common/types/interface.types.js"

 

const userSchema = new mongoose.Schema<IUser>({
  firstName: {
    type: String,
    required: true,
    trim: true,
    minLength: [3, 'First name must be at least 3 characters long'],
    maxLength: [50, 'First name must be less than 50 characters long']
  },

  lastName: {
    type: String,
    required: true,
    trim: true,
    minLength: [3, 'Last name must be at least 3 characters long'],
    maxLength: [50, 'Last name must be less than 50 characters long']
  },

  email: {
    type: String,
    required: true,
    index: {
      name: 'email_unique',
      unique: true
    }
  },

  password: {
    type: String,
    required: true
  },

  phoneNumber: String,

  age: Number,
},
{
  toJSON: { getters: true },
  toObject: { getters: true },
  timestamps: true
});


userSchema.virtual('fullName').get(function () {
  return this.firstName + ' ' + this.lastName;
});


const User : Model <IUser>= mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;