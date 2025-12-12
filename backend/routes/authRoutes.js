import express from "express";
import {
  adminLogin,
  checkAuth,
  forgotPassword,
  getAllUsers,
  getProfile,
  login,
  logout,
  resetPassword,
  signUp,
  updateProfile,
} from "../controllers/authController.js";
const router = express.Router();
import upload from "../middleware/multer.js";

router.post("/signup", upload.single("profile"), signUp);
router.post("/login", login);
router.post("/logout", logout); 
router.get("/get-profile", checkAuth, getProfile);
router.post("/update-profile",checkAuth, upload.single("image1"), updateProfile);
router.get("/get-all-users",getAllUsers)
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/adminlogin",adminLogin);

export default router;
