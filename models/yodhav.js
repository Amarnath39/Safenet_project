const mongoose=require("mongoose")
const yodhavSchema=mongoose.Schema({
        caseId: {
            type: String,
            required: true,
            unique: true
        },
        name:String,
        email:String,
        details:String,
        location:String,
        image:String,
        govIdType: { type: String, default: null },
        govIdNumber: { type: String, default: null },
        status: {
            type: String,
            enum: ['Pending', 'In Progress', 'Resolved'],
            default: 'Pending'
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    })
      const yodhavmodal=mongoose.model("yodhav",yodhavSchema) //yodhav-collection name ..model is basically a collection
    module.exports=yodhavmodal
