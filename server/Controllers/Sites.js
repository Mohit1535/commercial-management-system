import { Sites } from "../../commercial-management-system/src/assets";
import Site from "../Models/Sites"

import Site from "../Models/Sites.js";

export const getSites = async (req, res) => {
  try {
    const session = req.session;

    if (session.role === "ADMIN") {
      const filter = {};

      if (req.query.siteName) {
        filter.siteName = req.query.siteName;
      }

      if (req.query.status) {
        filter.status = req.query.status.toUpperCase();
      }

      const sites = await Site.find(filter)
        .sort({ createdAt: -1 })
        .lean();

      return res.status(200).json({
        success: true,
        sites,
      });
    }

    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  } catch (error) {
    console.error("Get Sites Error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to fetch Sites",
    });
  }
};

export const createSites = async (req, res) => {
  try {
    const session = req.session;

    if (session.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        error: "Access denied. Admin only.",
      });
    }

    const { siteName, status } = req.body;

    if (!siteName) {
      return res.status(400).json({
        success: false,
        error: "Site name is required",
      });
    }

    const sites = await Site.create({
      siteName,
      status: status || "ACTIVE",
    });

    return res.status(201).json({
      success: true,
      message: "Site created successfully",
      sites,
    });
  } catch (error) {
    console.error("Create Site Error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to create site",
    });
  }
};

export const updateSites = async (req, res) => {
  try {
    const session = req.session;

    if (session.role !== "ADMIN") {
      return res.status(403).json({
        error: "Access denied",
      });
    }

    const { id } = req.params;
    const { siteName, status } = req.body;

    const site = await Site.findByIdAndUpdate(
      id,
      {
        siteName,
        status,
      },
      { new: true, runValidators: true }
    );

    if (!site) {
      return res.status(404).json({
        error: "Site not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Site updated successfully",
      site,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Failed to update the site",
    });
  }
}

export const deleteSites = async (req, res) => {
    try {
        const session = req.session;
        const { id } = req.params;

        if (session.role === "ADMIN") {
            const sites = await Sites.findByIdAndDelete(id);

            if (!sites) {
                return res.status(404).json({
                    success: false,
                    error: "Site not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Site deleted successfully",
                sites
            });
        }

        return res.status(403).json({
            success: false,
            error: "Access denied. Only admin can delete sites."
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: "Failed to delete site"
        });
    }
};