import WorkShift from "../Models/WorkShift.js";
import Notification from "../Models/Notification.js";
import User from "../Models/User.js";

const workShiftController = {
  AssignShift: async (req, res) => {
    try {
      const shifts = req.body;

      if (!Array.isArray(shifts)) {
        return res.status(400).json({ message: "Dữ liệu gửi lên phải là mảng" });
      }

      const errors = [];
      const success = [];
      const users = await User.find({ role: "user" });

      for (const item of shifts) {
        const { user, day, shift } = item;

        if (!user || !day || !shift) {
          errors.push({ item, error: "Thiếu thông tin user/day/shift" });
          continue;
        }

        try {
          const existing = await WorkShift.findOne({ user, day, shift });
          if (existing) {
            errors.push({ item, error: "Đã phân ca" });
            continue;
          }

          const newShift = new WorkShift({ user, day, shift });
          await newShift.save();
          success.push(newShift);
        } catch (err) {
          errors.push({ item, error: err.message });
          console.error("Lỗi khi lưu ca:", err);
        }
      }
      const notifications = users.map(u => ({
        userId: u._id,
        message: "Admin vừa phân ca mới. Hãy kiểm tra lịch của bạn!",
        type: "info"
      }));
      await Notification.insertMany(notifications);

      return res.status(207).json({
        message: "Kết quả phân ca và thông báo đã gửi",
        successCount: success.length,
        errorCount: errors.length,
        success,
        errors
      });
    } catch (err) {
      console.error("Lỗi phân ca:", err);
      res.status(500).json({ error: "Lỗi server" });
    }
  },
    GetAllShifts: async(req,res) =>{
        try {
            const shifts = await WorkShift.find().populate("user", "username");
            res.json(shifts);
        } catch (err) {
            res.status(500).json({ error: "Lỗi server" });
        }
    },
    DeleteAssign: async(req,res) =>{
      try {
      await WorkShift.deleteMany({});
      res.status(200).json({ message: 'Đã xoá toàn bộ phân ca.' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Lỗi server khi xoá phân ca.' });
    }
  }
}
export default workShiftController