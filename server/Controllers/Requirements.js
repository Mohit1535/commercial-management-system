
import Requirements from "../Models/Requirements.js";
import Supervisor from "../Models/Supervisor.js";

// ============================================
// HELPER: GET ATTACHMENT PATH
// ============================================

const getAttachmentPath = (file) => {
  if (!file) {
    return "";
  }

  return `/uploads/${file.filename}`;
};

// ============================================
// HELPER: PARSE SITES
// ============================================

const parseSites = (sites) => {
  if (Array.isArray(sites)) {
    return sites;
  }

  if (typeof sites === "string") {
    try {
      const parsed = JSON.parse(sites);

      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [sites];
    }
  }

  return [];
};


// ============================================
// GET REQUIREMENTS
// ADMIN: GET ALL REQUIREMENTS
// SUPERVISOR: GET OWN REQUIREMENTS
// ============================================

export const getRequirements = async (req, res) => {
  try {
    const session = req.session;

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const filter = {};

    // ADMIN
    if (session.role === "ADMIN") {

      if (req.query.status) {
        filter.status = req.query.status;
      }

      const requirements = await Requirements.find(filter)
        .populate("supervisorsId")
        .sort({ createdAt: -1 })
        .lean();

      const data = requirements.map((r) => ({
        ...r,

        id: r._id.toString(),

        supervisors: r.supervisorsId || null,

        supervisorsId:
          r.supervisorsId?._id?.toString() || null,
      }));

      return res.status(200).json({
        success: true,
        data,
      });
    }

    // SUPERVISOR
    else if (session.role === "SUPERVISOR") {

      const supervisor = await Supervisor.findOne({
        userId: session.userId,
      });

      if (!supervisor) {
        return res.status(404).json({
          success: false,
          message: "Supervisor not found",
        });
      }

      const requirements = await Requirements.find({
        supervisorsId: supervisor._id,
      })
        .sort({ createdAt: -1 })
        .lean();

      const data = requirements.map((r) => ({
        ...r,

        id: r._id.toString(),

        requirementsId: r._id.toString(),
      }));

      return res.status(200).json({
        success: true,
        data,
      });
    }

    // OTHER ROLES
    else {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

  } catch (error) {
    console.error("Get Requirements Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get requirements",
      error: error.message,
    });
  }
};


// ============================================
// CREATE REQUIREMENTS
// ONLY SUPERVISOR
// ============================================

export const createRequirements = async (req, res) => {
  try {
    const session = req.session;

    if (!session) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized user",
      });
    }

    // Check role
    if (session.role !== "SUPERVISOR") {
      return res.status(403).json({
        success: false,
        error: "Only supervisors can create requirements",
      });
    }

    const {
      itemName,
      amount,
      quantity,
      sites,
      description,
      requirementDate
    } = req.body;

    // Find logged-in supervisor
    const supervisor = await Supervisor.findOne({
      userId: session.userId,
    });

    if (!supervisor) {
      return res.status(404).json({
        success: false,
        error: "Supervisor not found",
      });
    }

    // Parse sites
    const siteValue = parseSites(sites);

    // Validate fields
    if (
      !itemName?.trim() ||
      amount === undefined ||
      amount === "" ||
      requirementDate==="" ||
      quantity === undefined ||
      quantity === "" ||
      siteValue.length === 0 ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please fill all required fields",
      });
    }

    // Validate numbers
    if (
      !Number.isFinite(Number(amount)) ||
      !Number.isFinite(Number(quantity))
    ) {
      return res.status(400).json({
        success: false,
        error: "Amount and quantity must be valid numbers",
      });
    }

    // Get uploaded image path
    const uploadImage = getAttachmentPath(req.file);

    // Create requirement
    const requirement = await Requirements.create({
      itemName: itemName.trim(),
      amount: Number(amount),
      quantity: Number(quantity),
      sites: siteValue,
      description,
      requirementDate,
      uploadImage,

      userId: session.userId,
      supervisorsId: supervisor._id,

      status: "PENDING",
    });

    const data = {
      ...requirement.toObject(),

      id: requirement._id.toString(),

      requirementsId: requirement._id.toString(),
    };

    return res.status(201).json({
      success: true,
      message: "Requirement created successfully",
      data,
    });

  } catch (error) {
    console.error("Create Requirements Error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to create requirements",
      details: error.message,
    });
  }
};


// ============================================
// UPDATE REQUIREMENTS
// ONLY SUPERVISOR CAN EDIT OWN REQUIREMENTS
// ============================================

export const updateRequirements = async (req, res) => {
  try {
    const { id } = req.params;
    const session = req.session;



    if (!session) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized user",
      });
    }

if (session.role === "ADMIN") {
  const { status, deliveryStatus } = req.body;

  const updateData = {};
  if (status !== undefined) updateData.status = status;
  if (deliveryStatus !== undefined) updateData.deliveryStatus = deliveryStatus;

  const requirement = await Requirements.findByIdAndUpdate(
    id,
    updateData,
    { new: true, runValidators: true }
  ).populate("supervisorsId");

  if (!requirement) {
    return res.status(404).json({
      success: false,
      error: "Requirement not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: {
      ...requirement.toObject(),
      id: requirement._id.toString(),
      supervisor: requirement.supervisorsId,
      supervisorsId: requirement.supervisorsId?._id?.toString(),
    },
  });
}

    if (session.role !== "SUPERVISOR") {
      return res.status(403).json({
        success: false,
        error: "Only supervisors are eligible to edit",
      });
    }

    // Find supervisor
    const supervisor = await Supervisor.findOne({
      userId: session.userId,
    });

    if (!supervisor) {
      return res.status(404).json({
        success: false,
        error: "Supervisor not found",
      });
    }

    // Find own requirement
    const existingRequirement = await Requirements.findOne({
      _id: id,
      supervisorsId: supervisor._id,
    });

    if (!existingRequirement) {
      return res.status(404).json({
        success: false,
        error: "Requirement not found or unauthorized",
      });
    }

    const {
      itemName,
      amount,
      quantity,
      sites,
      requirementDate,
      status,
      description,
    } = req.body;


  
    // Prepare update data
    const updateData = {};

    if (itemName !== undefined) {
      updateData.itemName = itemName.trim();
    }

    if (amount !== undefined && amount !== "") {
      updateData.amount = Number(amount);
    }

    if (quantity !== undefined && quantity !== "") {
      updateData.quantity = Number(quantity);
    }


    if(requirementDate !== undefined && requirementDate!==""){
      updateData.requirementDate=Date(requirementDate);
    }
    if (sites !== undefined) {
      updateData.sites = parseSites(sites);
    }

    if (description !== undefined) {
      updateData.description = description;
    }

    // Preserve old image if no new image is uploaded
    if (req.file) {
      updateData.uploadImage = getAttachmentPath(req.file);
    }

    // Update requirement
    const requirement = await Requirements.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    const data = {
      ...requirement.toObject(),

      id: requirement._id.toString(),

      requirementsId: requirement._id.toString(),
    };

    return res.status(200).json({
      success: true,
      message: "Requirement updated successfully",
      data,
    });

  } catch (error) {
    console.error("Update Requirements Error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to update requirements",
      details: error.message,
    });
  }
};


// ============================================
// DELETE REQUIREMENTS
// ONLY ADMIN
// ============================================

export const deleteRequirements = async (req, res) => {
  try {
    const { id } = req.params;
    const session = req.session;

    if (!session) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized user",
      });
    }

    // Only Admin can delete
    if (session.role !== "SUPERVISOR") {
      return res.status(403).json({
        success: false,
        error: "Only Supervisor can delete requirements",
      });
    }

    const requirement = await Requirements.findByIdAndDelete(id);

    if (!requirement) {
      return res.status(404).json({
        success: false,
        error: "Requirement not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Requirement deleted successfully",
      data: requirement,
    });

  } catch (error) {
    console.error("Delete Requirements Error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to delete requirements",
      details: error.message,
    });
  }
};
