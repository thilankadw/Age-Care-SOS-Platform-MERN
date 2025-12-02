const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { createAccessToken, createRefreshToken } = require("../utils/token");

exports.Register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      userName,
      email,
      password,
      dob,
      mobile,
      gender,
      address,
      nic,
    } = req.body;

    const isExisting = await User.findOne({ email });

    if (isExisting) {
      return res.status(409).json({ message: "Email is already existing." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      userName,
      email,
      password: hashedPassword,
      dob,
      mobile,
      gender,
      address,
      nic,
    });

    await user.save();
    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    return res
      .status(200)
      .cookie("refreshtoken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV == "PROD",
        maxAge: 1000 * 60 * 60 * 24,
      })
      .json({
        message: "User registered successfully.",
        accessToken: accessToken,
        user: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          userName: user.userName,
          email: user.email,
          mobile: user.mobile,
          gender: user.gender,
          address: user.address,
          nic: user.nic,
        },
      });
  } catch (error) {
    console.error(error);
    return res.status(error.status).json({ message: error.message });
  }
};

exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Email not found." });
    }

    if (!(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: "Invalid password." });
    }

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    return res
      .status(200)
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "PROD",
        maxAge: 1000 * 60 * 60 * 24 * 2,
      })
      .json({
        message: "User logged in successfully",
        accessToken: accessToken,
        user: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          userName: user.userName,
          email: user.email,
          mobile: user.mobile,
          gender: user.gender,
          address: user.address,
          nic: user.nic,
        },
      });
  } catch (error) {
    console.error(error);
    return res.status(error.status).json({ message: error.message });
  }
};

exports.RefreshAcessToken = async (req, res) => {
  const refreshToken = req.body.refreshToken;

  if (!refreshToken) {
    return res
      .status(401)
      .json({ message: "Refresh token is missing or invalid." });
  }
  try {
    jwt.verify(refreshToken, process.env.JWT_SECRET, async (err, decoded) => {
      console.log(decoded);
      if (err) {
        return res.status(403).json({ message: "Invalid refresh token." });
      }

      const user = await User.findById(decoded.user._id);

      if (!user) {
        return res.status(404).json({ message: "No user found." });
      }

      const newAccessToken = createAccessToken(user);

      return res.status(200).json({
        message: "Access token generated successfully.",
        accessToken: newAccessToken,
        userId: user._id,
      });
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
};
