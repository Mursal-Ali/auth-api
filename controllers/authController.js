const User = require("../models/User");
const transporter = require("../config/email");
const {
  generateToken,
  generateResetToken,
  hashResetToken,
} = require("../utils/tokens");

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists!" });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    await transporter.sendMail({
      to: user.email,
      subject: "Welcome To Our ShopX",
      html: `
            <h1>Hello, ${user.name}</h1>
            <p>Welcome to our ShopX and your account has been successfully</p>
            <p>We're are glad to have you hear</p>
            `,
    });

    res.status(201).json({
      message: "Account created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Invalid email / password" });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email / password" });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    const resetToken = generateResetToken();
    const hashedResetToken = hashResetToken(resetToken);

    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

    user.resetPasswordToken = hashedResetToken;
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save();

    await transporter.sendMail({
      to: user.email,
      subject: "Reset Password",
      html: `
            <h1>Hello, ${user.name}</h1>
            <p>Please click the link below to reset your password</p>
            <a href="${resetUrl}">${resetUrl}</a>
            <p>The link expires in 15 minutes</p>
            `,
    });

    res.status(200).json({
      message: "Reset link sent to your email",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const { token } = req.params;

    const hashedToken = hashResetToken(token);

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid / expired token" });
    }

    user.password = password;

    user.resetPasswordToken = null;
    user.resetPasswordExpire = null;

    await user.save();

    res.status(200).json({
      message: "Password is reset successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET PROFILE - to testify that my authMiddleware actually protects routes
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  getProfile,
};
