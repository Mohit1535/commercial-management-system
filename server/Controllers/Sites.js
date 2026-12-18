import Site from "../Models/Sites.js";

// =====================================================
// GET ALL SITES
// =====================================================
export const getSites = async (req, res) => {
    try {
        const session = req.session;

        if (!session || session.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Access denied",
            });
        }

        const filter = {};

        // Search by site name
        if (req.query.siteName) {
            filter.siteName = {
                $regex: req.query.siteName,
                $options: "i",
            };
        }

        // Filter by status
        if (req.query.status) {
            filter.status = req.query.status.toUpperCase();
        }

        const sites = await Site.find(filter)
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            count: sites.length,
            sites,
        });

    } catch (error) {
        console.error("Get Sites Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch sites",
        });
    }
};

// =====================================================
// CREATE SITE
// =====================================================
export const createSites = async (req, res) => {
    try {
        const session = req.session;

        if (!session || session.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const { siteName, status } = req.body;

        // Validation
        if (!siteName || !siteName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Site name is required",
            });
        }

        // Create site
        const site = await Site.create({
            siteName: siteName.trim(),
            status: status || "ACTIVE",
        });

        return res.status(201).json({
            success: true,
            message: "Site created successfully",
            site,
        });

    } catch (error) {
        console.error("Create Site Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create site",
        });
    }
};

// =====================================================
// UPDATE SITE
// =====================================================
export const updateSites = async (req, res) => {
    try {
        const session = req.session;

        if (!session || session.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const { id } = req.params;
        const { siteName, status } = req.body;

        // Validation
        if (!siteName || !siteName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Site name is required",
            });
        }

        if (status && !["ACTIVE", "INACTIVE"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status",
            });
        }

        const site = await Site.findByIdAndUpdate(
            id,
            {
                siteName: siteName.trim(),
                status: status || "ACTIVE",
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!site) {
            return res.status(404).json({
                success: false,
                message: "Site not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Site updated successfully",
            site,
        });

    } catch (error) {
        console.error("Update Site Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update site",
        });
    }
};

// =====================================================
// UPDATE SITE STATUS
// =====================================================
export const updateSiteStatus = async (req, res) => {
    try {
        const session = req.session;

        if (!session || session.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const { id } = req.params;
        const { status } = req.body;

        if (!["ACTIVE", "INACTIVE"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be ACTIVE or INACTIVE",
            });
        }

        const site = await Site.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!site) {
            return res.status(404).json({
                success: false,
                message: "Site not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Site status updated successfully",
            site,
        });

    } catch (error) {
        console.error("Update Site Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update site status",
        });
    }
};

// =====================================================
// DELETE SITE
// =====================================================
export const deleteSites = async (req, res) => {
    try {
        const session = req.session;
        const { id } = req.params;

        if (!session || session.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const site = await Site.findByIdAndDelete(id);

        if (!site) {
            return res.status(404).json({
                success: false,
                message: "Site not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Site deleted successfully",
            site,
        });

    } catch (error) {
        console.error("Delete Site Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete site",
        });
    }
};