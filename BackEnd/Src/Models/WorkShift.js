import mongoose from "mongoose";

const WorkShiftSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  day: { 
    type: String, 
    enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], 
    required: true 
  },
  shift: { 
    type: String, 
    enum: ["Morning", "Afternoon"], 
    required: true 
  }
});


WorkShiftSchema.index({ day: 1, shift: 1 });

const WorkShift = mongoose.model("WorkShift", WorkShiftSchema);
export default WorkShift;
