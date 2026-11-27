import  { model, Schema } from "mongoose";

const userSchema = new Schema({
    name: String,
    email: {
        type: String,
        require: [true, "Email Required"],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        require: [true, "Password Required"],
        minlength: 6
    },
    age: {
        type: Number,
        default: 18
    },
    loginDate: {
        type: Date,
        default: Date.now
    },
    address: {
        street: String,
        city: String,
        state: String,
        zip: Number
    },
    role: {
        type: String,
        enum: ["user", "admin", "superAdmin", "moderator", "editor"],
        default: "user"
    }
},{
    timestamps: true
})

export const User = model("User", userSchema)