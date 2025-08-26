import mongoose from "mongoose";
const workRegistrationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  type: {
    type: String,
    enum: ["Đăng kí ca làm", "Đăng kí tăng ca", "Đăng kí nghỉ phép"], 
    required: true,
  },
  From:{
    type: Date,
    required: true,
  },
  To: {
    type: Date,
    required: true,

  },
  shift: {
    type: String,
    enum: ["morning", "afternoon"],
    required: function () {
      return this.type === "Đăng kí ca làm";
    },
  },
  reason: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  status: {
  type: String,
  enum: ["Chờ duyệt", "Đã duyệt", "Không duyệt"],
  default: "Chờ duyệt"
}
});
const workRegistration = mongoose.model('workRegistration',workRegistrationSchema)
export default workRegistration