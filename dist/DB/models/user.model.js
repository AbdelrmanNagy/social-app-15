import mongoose, { Model } from "mongoose";
const userSchema = new mongoose.Schema({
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
}, {
    toJSON: { getters: true },
    toObject: { getters: true },
    timestamps: true
});
userSchema.virtual('fullName').get(function () {
    return this.firstName + ' ' + this.lastName;
});
const User = mongoose.models.User || mongoose.model('User', userSchema);
// export default User;
// const userschema = new Schema({
//     firstName: {
//         type: String,
//         required: true,
//         trim: true,
//         minLength: [3, "first name must be at least 3 characters"],
//         maxLength: [50, "first name must be at most 50 characters"]
//     },
//     lastName: {
//         type: String,
//         required: true,
//         trim: true,
//         minLength: [3, "last name must be at least 3 characters"],
//         maxLength: [50, "last name must be at most 50 characters"]
//     },
//     email:{
//         type:String,
//         required:true,
//         index:{
//             name:"email_index",
//             unique:true,
//         }
//     },
//     password:{
//         type:String,
//         required:true,
//     },
//     role:{
//         type:String,
//         enum:Object.values(USER)
//     },
//     gender: {
//         type: String,
//         enum: Object.values(gendar)
//     },
//     status:{
//         type:String,
//         enum:Object.values(status)
//     },
//     phonenum: { type: String },
// },
//# sourceMappingURL=user.model.js.map