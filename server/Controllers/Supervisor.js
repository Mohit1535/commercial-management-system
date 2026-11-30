import Supervisor from "../Models/Supervisor.js";
import bcrypt from "bcrypt";
import User from "../Models/user.js";

// ================= GET SUPERVISORS =================


export const getMySupervisor=async(req,res)=>{
  try{
const session=req.session;
if(!session?.userId){
        return res.status(401).json({
        success: false,
        message: "User is not authenticated.",
      });
}

const supervisor=await Supervisor.findOne({userId:session.userId}).select("firstName lastName contactNo userName sites").lean();

    if (!supervisor) {
      return res.status(404).json({
        success: false,
        message: "Supervisor not found.",
      });
    }

    return res.status(200).json({
      
      supervisor: {
        ...supervisor,
        id: supervisor._id.toString(),
        sites: Array.isArray(supervisor.sites)
          ? supervisor.sites
          : supervisor.sites
            ? [supervisor.sites]
            : [],}
    })
  }
  catch(error){

    return res.status(500).json({
      success: false,
      message: "Failed to fetch supervisor details.",
      error: error.message,
    });
  }
}
export const getSupervisor = async (req, res) =>  {
  try {
    const session = req.session;

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const filter = {};

    if (session.role === "ADMIN") {
      const { sites, firstName, lastName } = req.query;

      if (sites) filter.sites = sites;
      if (firstName) filter.firstName = firstName;
      if (lastName) filter.lastName = lastName;
    } else if (session.role === "SUPERVISOR") {
      filter.userId = session.userId;
    } else {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const supervisors = await Supervisor.find(filter)
      .populate("userId", "userName role")
      .sort({ createdAt: -1 })
      .lean();

    const data = supervisors.map((s) => ({
      ...s,
      id: s._id.toString(),
      supervisorName: `${s.firstName} ${s.lastName}`,
      userName: s.userId?.userName || "",
      role: s.userId?.role || "",
    }));

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get Supervisor Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get Supervisors",
    });
  }
};

// ================= CREATE SUPERVISOR =================
export const createSupervisor = async (req, res) => {
  try {
    const session = req.session;

    if (!session || session.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create supervisors",
      });
    }

    const {
      firstName,
      lastName,
      userName,
      password,
      sites,
      contactNo,
    } = req.body;

    // Validation
    if (!firstName || !lastName || !userName || !password || !contactNo) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const siteArray = Array.isArray(sites)
      ? sites
      : sites
      ? [sites]
      : [];

    // if (siteArray.length === 0) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "Please assign at least one site",
    //   });
    // }

    // Check username
    const existingUser = await User.findOne({ userName });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Username already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await User.create({
      userName,
      password: hashedPassword,
      role: "SUPERVISOR",
    });

    // Create Supervisor
    const supervisor = await Supervisor.create({
      userId: user._id,
      firstName,
      lastName,
      sites: siteArray,
      contactNo,
    });

    return res.status(201).json({
      success: true,
      message: "Supervisor created successfully",
      supervisor: {
        ...supervisor.toObject(),
        userName: user.userName,
        supervisorName: `${supervisor.firstName} ${supervisor.lastName}`,
      },
    });
  } catch (error) {
    console.error("Create Supervisor Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create supervisor",
      details: error.message,
    });
  }
};

// ================= UPDATE SUPERVISOR =================
export const updateSupervisor = async (req, res) => {
  try {
    const { firstName, lastName, userName, sites, password, contactNo } =
      req.body;

    const { id } = req.params;
    const session = req.session;

    if (!session || session.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    const supervisor = await Supervisor.findById(id);

    if (!supervisor) {
      return res.status(404).json({
        success: false,
        message: "Supervisor not found",
      });
    }

    const siteArray = Array.isArray(sites)
      ? sites
      : sites
      ? [sites]
      : [];

    if (siteArray.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please assign at least one site",
      });
    }

    // Update Supervisor details
    supervisor.firstName = firstName;
    supervisor.lastName = lastName;
    supervisor.contactNo = contactNo;
    supervisor.sites = siteArray;

    await supervisor.save();

    // Check username duplication (excluding current User)
    const existingUser = await User.findOne({
      userName,
      _id: { $ne: supervisor.userId },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Username already exists",
      });
    }

    const updateData = { userName };

    if (password?.trim()) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(
      supervisor.userId,
      updateData,
      { new: true }
    ).select("-password");

    return res.status(200).json({
      success: true,
      message: "Supervisor updated successfully",
      supervisor: {
        ...supervisor.toObject(),
        userName: user?.userName || "",
        supervisorName: `${supervisor.firstName} ${supervisor.lastName}`,
      },
    });
  } catch (error) {
    console.error("Update Supervisor Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update supervisor",
      details: error.message,
    });
  }
};

// ================= DELETE SUPERVISOR =================
export const deleteSupervisor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.session || req.session.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete supervisors",
      });
    }

    const supervisor = await Supervisor.findById(id);

    if (!supervisor) {
      return res.status(404).json({
        success: false,
        message: "Supervisor not found",
      });
    }

    // Delete linked User as well
    await User.findByIdAndDelete(supervisor.userId);
    await Supervisor.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Supervisor deleted successfully",
    });
  } catch (error) {
    console.error("Delete Supervisor Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete supervisor",
      details: error.message,
    });
  }
};