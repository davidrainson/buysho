import UserModel from "../models/userModel.js";

const adminLogin = async (req,res,next)=>{
  try {
    const {userId} = req.user;

    const user = await UserModel.findById(userId);
    if(!user){
      return res.status(404).json({success:false,message:"User Not Found"})
    }

    if(user.role!=="admin"){
      return res.status(401).json({success:false,message:"You are not authorized to admin login"})
    }
    next();
  } catch (error) {
    
  }
}

export default adminLogin;