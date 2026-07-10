const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "Name must be at least 3 chars long!"],
      maxLength: [30, "Name should exceed 30 chars long!"],
    },

    username: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      minLength: [3, "Username should be at least 3 chars long!"],
      maxLength: [30, "Username should not exceed 30 chars long!"],
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minLength: [8, "Password should be at least 8 chars long!"],
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    avatar: {
      type: String,
      default: "",
    },

    resetPasswordToken: String,

    resetPasswordExpire: Date,
  },
  { timestamps: true },
);

// hash password automatically
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

// compare password automatically using comparePassword method
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
