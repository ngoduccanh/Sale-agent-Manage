import mongoose from "mongoose";
const WorkSchema = new mongoose.Schema({
    title: String,
    assignedTo:{
        type: mongoose.Schema.Types.ObjectId, 
            ref: "User", 
            required: true 
    },
    deadline: Date,
    image: String,
})
const Work = mongoose.model("Work", WorkSchema);
export default Work;