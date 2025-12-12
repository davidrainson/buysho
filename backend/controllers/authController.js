import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";
import { v2 as cloudinary } from "cloudinary";
import crypto from "crypto";
// import {
//   sendPasswordResetEmail,
//   sendResetSuccessEmail,
// } from "../utils/email.js";
import { sendEmail } from "../utils/email.config.js";
import { clientUrl } from "../server.js";

const defaultPic =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQApAMBIgACEQEDEQH/xAAbAAEBAAMBAQEAAAAAAAAAAAAABQEDBAIGB//EADAQAAICAQIFAwIEBwEAAAAAAAABAgMRBDEFEyFBURJhcYHBIjKhsSMzQlJikdEU/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AP0QAAAAAAAAAAAZCTlJJJt+EBgG9aPUNZ5T+rNdlVlT/iQlH5A8AAAAAAAAB7APYAgEAAAAAAAAAB06bRzvxLPoh58mqivm3Qrx0k+pdilFJJdF0QHPDRaeKxy1L3l1Zsporp/lxwbAADSaw0mvDAA4tRw6E05U/gf9vZk2yEq5uFi9Mlui+cvEalZQ5Y/HBZT9u4EgAAAAAD2AewBAIAAAAAAAAAdfDFnVL2Tf2+5XI/DZKOqin/UmiuAAAAAADFi9UJJ900ZPNklGucnskwIHdgLyAAAAB7APYAgEAAAAAAAAAN2kqnbcuW0nHrllv5JnCZJWWR8pNFMAAAAAAHNxBy/8slGLed8dkdJibxCTe2GB8+AnkAAAAD2AewBAIAAAAAAAAAbNNZyb4T7J9fguQnGefTJSS3aIB28KsUbJV9pLP1QFMAAAAAObiNnL00l3m8L7nRKSjFt7Lq/ghWz5lkpvu2/gDwugAAAAAHsA9gCAQAAAAAAAAAHqE3XNTjunk8mVFzkkt30AvxeYqXkyPHssAAAAOHil0oQjWtpdWTChxaDfLl26pk8AAAAAAB7APYAgEAAAAAZMpOTSim34SAwDsp4fbN5sxCPvuddfD6Ifmi5v/ICXVVO14ri5fsU9LoY1SU5v1T/RHVGKisRiorwjIAAAAAB4trhbBwmspkvUaGyr8UMzj+qK4A+e2fUyXLdPVb1nBN+cdTkt4bHGaptPxICaDbdRbT+eDx5XVGoAHsA9gCAQADPX2Bt0tXO1EIP8u7+AOjR6HmJWX5jF7R8lGuqFSxXFR+D3t0AAAAAAAAAAAAAAAAAA5rtDTZlxXol5j/w6QBCuqnTY4Tx065Xc1vYrcSq5mn9a3r6/QkvYAgEABQ4VDLsn9ET3sWOHQ9GmT7ybYHSAAAAAAAAAAAAAAAAAAAAAxOKlCUXs0fPyTi2nung+hIuvh6NVYvLz/sDQgEADL1KUaYJbKK/YyAPQAAAAAAAAAAAAAAAAAAAAAS+LJc6D7uIAHEgAB//Z";
const createToken = (id, res) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "strict",
    secure: true,
  });

  return token;
};

//user signup
export const signUp = async (req, res) => {
  try {
    //data get from fronend
    const { name, email, number, password } = req.body;

    const image = req.file;

    let profilePicUrl = "";

    if (image) {
      const imageUrl = await cloudinary.uploader.upload(image.path, {
        folder: "users/profile",
        format: "webp",
      });
      profilePicUrl = imageUrl.secure_url;
    }

    //check all the feilds
    if (!name || !email || !number || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Fill All the feilds..." });
    }

    let user = await UserModel.findOne({
      $or: [{ mobileNumber: number }, { email: email }],
    });

    //check unique number
    if (user) {
      return res.status(400).json({
        success: false,
        message: "User Already Exists...",
        error: "This Email or Phone Already Used",
      });
    }

    //check strong password
    if (password.length < 8) {
      return res
        .status(400)
        .json({ success: false, message: "Please Enter Strong Password..." });
    }

    //Password hashing
    const hashPassword = await bcrypt.hash(password, 10);

    //new user
    user = new UserModel({
      name: name,
      email: email,
      mobileNumber: Number(number),
      password: hashPassword,
      profile: profilePicUrl ? profilePicUrl : defaultPic,
    });

    //user model save
    await user.save();

    //token create
    const token = createToken(user._id, res);

    //response
    res.status(201).json({
      success: true,
      message: "User Created Successfully",
      token: token,
      user: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
    console.log(error.message);
  }
};

export const login = async (req, res) => {
  try {
    //data got from fronend
    const { identifier, password } = req.body;

    //check the user
    const user = await UserModel.findOne({
      $or: [{ mobileNumber: identifier }, { email: identifier }],
    });

    //invalid user check
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "You are not an existing user, please signup.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    //check password
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Credientials" });
    }
    //token create
    const token = createToken(user._id, res);

    //response
    res.status(200).json({
      success: true,
      message: "Login Successfully",
      token: token,
      user: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export const logout = async (req, res) => {
  try {
    if (req.cookies.token) {
      res.clearCookie("token");
      res
        .status(200)
        .json({ success: true, message: "Logged out successfully" });
    } else {
      res.status(400).json({
        success: false,
        message: "No Token Provided - Before Logout first login",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
    console.log(error.message);
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find({});
    if (!users) {
      return res
        .status(404)
        .json({ success: false, message: "Users Not Found" });
    }

    res.status(200).json({ success: true, totalUsers: users.length, users });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export const adminAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No Token Provided UnAuthorized, Login Again",
      });
    }

    const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (!decoded) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Token, Login Again" });
    }

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User Not Found - Login Again" });
    }
    if (user.role !== "admin") {
      return res.status(400).json({
        success: false,
        message: "You are not authorized so you can't access admin login",
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
    console.log(error.message);
  }
};

export const checkAuth = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No Token Provided UnAuthorized, Login Again",
      });
    }

    const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (!decoded) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Token, Login Again" });
    }

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User Not Found - Login Again" });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log("Error in checkauth ", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user;
    const user = await UserModel.findById(userId.id);
    res
      .status(200)
      .json({ success: true, message: "Profile Migrated", user: user });
  } catch (error) {
    console.log("Error in getprofile ", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, email, number } = req.body;
    const userId = req.user;
     if(!name || !email ||!number){
      return res.status(400).json({success:false,message:"Fill all fields"})
     }

    const image = req.file;

    let profilePicUrl = "";

    if (image) {
      const imageUrl = await cloudinary.uploader.upload(image.path, {
        folder: "users/profile",
        format: "webp",
      });
      profilePicUrl = imageUrl.secure_url;
    }

    await UserModel.findByIdAndUpdate(
      userId,
      {
        name: name,
        email: email,
        mobileNumber: number,
        profile:profilePicUrl,
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {}
};

// import User from "../models/userModel.js";

// export const updateProfile = async (req, res) => {
//   try {
//     const userId = req.user; // token decode la irukum
//     const { name, email, number } = req.body;

//     // Validate undefined fields → prevent unexpected field errors
//     if (!name || !email || !number) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, email & mobile number are required",
//       });
//     }

//     let updateData = {
//       name,
//       email,
//       mobileNumber: number,
//     };

//     // If image uploaded → update path
//     if (req.file) {
//       updateData.profile = "/uploads/profile/" + req.file.filename;
//     }

//     const updated = await User.findByIdAndUpdate(userId, updateData, {
//       new: true,
//     });

//     return res.json({
//       success: true,
//       message: "Profile updated successfully",
//       user: updated,
//     });
//   } catch (error) {
//     console.log("UPDATE PROFILE ERROR:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };


export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Email not found" });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(20).toString("hex");
    const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000; // 1 hour

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpiresAt = resetTokenExpiresAt;

    await user.save();

    const link = `${clientUrl}/reset-password/${resetToken}`;
    const success = await sendEmail(user.email, "Password Reset Request", link);

    if (!success) {
      return res
        .status(500)
        .json({ success: false, message: "Failed to send reset email" });
    }

    res.status(200).json({
      success: true,
      message: "Password reset link sent to your email",
      resetToken,
    });
  } catch (error) {
    console.log("Error in forgotPassword ", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await UserModel.findOne({
      resetPasswordToken: token,
      resetPasswordExpiresAt: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired reset token" });
    }

    // update password
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiresAt = undefined;
    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Password reset successful" });
  } catch (error) {
    console.log("Error in resetPassword ", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { number, password } = req.body;
    console.log(number, password);

    const user = await UserModel.findOne({ mobileNumber: number });
    console.log(user);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User Not Found" });
    }

    const comparePassword = await bcrypt.compare(password, user.password);

    if (!user.mobileNumber || !comparePassword) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Credientials" });
    }

    res
      .status(200)
      .json({ success: true, message: "Admin Login Successfully" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
