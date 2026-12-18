
import User from "../Models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Supervisor from "../Models/Supervisor.js";
export const login = async (req, res) => {
  try {
    const { userName, password, role } = req.body;

    if (!userName || !password || !role) {
      return res.status(400).json({
        success: false,
        error: "Username, password and role are required",
      });
    }




    const user = await User.findOne({
      userName: userName.trim(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Invalid username or password",
      }); 
    }

if(user.role?.toUpperCase()==="SUPERVISOR"){
const supervisor=await Supervisor.findOne({userId:user._id})
if(!supervisor){
    return res.status(401).json({error:"Invalid role"})
}

if (supervisor.status?.toUpperCase() !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        error: "Your account is not active",
      });
    }
}

    if (user.role?.toUpperCase() !== role.toUpperCase()) {
      return res.status(403).json({
        success: false,
        error: "Invalid user role",
      });
    }

    

    const isValidPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
        userName: user.userName,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        userName: user.userName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};

export const session = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            user: req.session
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: "Server error"
        });
    }
};
