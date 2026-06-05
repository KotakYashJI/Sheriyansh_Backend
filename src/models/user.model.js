import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: [true, "username already taken"]
    },
    email: {
        type: String,
        required: true,
        unique: [true, "email already exist"]
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    isverified: {
        type: Boolean,
        default: false
    }
});

userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
})

userSchema.methods.comparePassword = async function (enteredpassword) {
    return await bcrypt.compare(enteredpassword, this.password);
}

export const usermodel = mongoose.model("user", userSchema);