import mongoose from "mongoose";

const requirementSchema = new mongoose.Schema(
    {
supervisorsId:{
    type: mongoose.Schema.Types.ObjectId,
      ref: "Supervisor",
      required: true,

},
        itemName: {
            type: String,
            required: true,
            trim: true
        },


        requirementDate:{
type:Date,
required:true,

        },

        amount: {
            type: Number,
            required: true
        },

        quantity: {
            type: Number,
            required: true
        },

        sites: {
            type: [String],
            required: true,
            default: []
        },

        description: {
            type: String,
            required: true
        },
     status: {
    type: String,
    enum: ["PENDING", "APPROVED", "UNAPPROVED"],
    default: "PENDING"
},

deliveryStatus:{
    type:String,
    enum:["ONHOLD","PENDING", "DISPATCH"],
    default:"PENDING"
},
        
        uploadImage:{
            type:String,
           default:""
        },

    },
    {
        timestamps: true
    }
);

const Requirements =
    mongoose.models.Requirements ||
    mongoose.model("Requirements", requirementSchema);

export default Requirements;