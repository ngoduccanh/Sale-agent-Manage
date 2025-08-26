import Work from "../Models/Work.js";
import Notification from "../Models/Notification.js";
import multer from "multer"
const workController = {
  UpdateWork: async (req, res) => {
    try {
      const { title, assignedTo, deadline } = req.body;
      const image = req.file ? req.file.filename : null;

      const newWork = new Work({ title, assignedTo, deadline, image });
      await newWork.save();

      await Notification.create({
      userId: assignedTo,
      message: `Bạn được giao công việc: "${title}"`,
      type: "info",
    });

      res.status(201).json({ message: "Công việc đã được tạo", work: newWork });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Đã xảy ra lỗi khi tạo công việc" });
    }
  },

  GetWork: async (req, res) => {
    try {
      const works = await Work.find().populate("assignedTo", "username");
      res.json(works);
    } catch (err) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },
  DeleteWork: async(req, res) =>{
    try {
    const { id } = req.params;
    const deleted = await Work.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Không tìm thấy công việc." });
    }
    res.status(200).json({ message: "Đã xóa công việc thành công." });
  } catch (error) {
    console.error("Lỗi khi xóa công việc:", error);
    res.status(500).json({ message: "Lỗi server." });
  }
 }
}
export default workController;