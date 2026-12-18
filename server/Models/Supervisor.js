import mongoose from "mongoose";

const supervisorSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        firstName: {
            type: String,
            required: true,
            trim: true,
        },

        lastName: {
            type: String,
            required: true,
            trim: true,
        },

        contactNo: {
            type: String,
            required: true,
        },

        sites: {
            type: [String],
            default: []
        },
    status:{
        type:String,
        enum:["ACTIVE","INACTIVE"],
        default:"ACTIVE",
        required:true
    }
    },
    {
        timestamps: true,
    }
);

const Supervisor =
    mongoose.models.Supervisor ||
    mongoose.model("Supervisor", supervisorSchema);

export default Supervisor;