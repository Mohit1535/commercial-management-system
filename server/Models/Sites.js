import mongoose from "mongoose";

const siteSchema = new mongoose.Schema(
    {
        siteName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },

        status: {
            type: String,
            enum: ["ACTIVE", "INACTIVE"],
            default: "ACTIVE",
        },
    },
    {
        timestamps: true,
    }
);

const Site =
    mongoose.models.Site ||
    mongoose.model("Site", siteSchema);

export default Site;