import workRegistration from "../Models/WorkRegistration.js";
import Notification from "../Models/Notification.js";
import User from "../Models/User.js";
const workRegistrationController = {
    createWorkRegistration: async (req, res) => {
    try {
        const { type, From, To, shift, reason } = req.body;
        const newRegistration = new workRegistration({
        userId: req.user._id,
        type,
        From,
        To,
        shift: type === "Đăng kí ca làm" ? shift : undefined,
        reason,
        status: "Chờ duyệt", 
        });
    await newRegistration.save();
    const admins = await User.find({ role: "admin" });
    const adminNotifications = admins.map(admin => ({
      userId: admin._id,
      message: `${req.user.username} đã đăng ký ${type}`,
      type: "info",
    }));
    await Notification.insertMany(adminNotifications);
        res.status(201).json({
        message: "Tạo đăng ký thành công",
        data: newRegistration,
        });
    } catch (error) {
        console.error(error);
        res.status(400).json({
        message: "Lỗi khi tạo đăng ký",
        error: error.message,
        });
    }
    },
    getall:async(req,res) =>{
        try {
        if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({ message: "Bạn không có quyền truy cập" });
        }
        const registrations = await workRegistration.find().populate("userId", "username");
        res.status(200).json(registrations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Lỗi server" });
    }
    },
    getMyRegistrations: async (req, res) => {
        try {
          const userId = req.user.id; 
          const registrations = await workRegistration
            .find({ userId })
            .populate("userId", "username email") 
            .sort({ createdAt: -1 });

          res.json(registrations);
        } catch (err) {
          console.error("Lỗi getMyRegistrations:", err);
          res.status(500).json({ error: "Lỗi server" });
        }
      },
    deleteRegistration:async(req,res) =>{
        try{
            const{id} = req.params;
            const deleted = await workRegistration.findByIdAndDelete(id)
            if(!deleted){
                return res.status(404).json({message: "không tìm thấy đăng kí công việc"})
            }
            return res.status(200).json({
            message: "Xóa đăng kí công việc thành công",
            deleted
            });
        }catch (error) {
        console.error("Lỗi khi xóa công việc:", error);
        res.status(500).json({ message: "Lỗi server." });
        }
    },
    approveRegistration:async(req, res) => {
        try {
            if (!req.user || req.user.role !== "admin") {
            return res.status(403).json({ message: "Bạn không có quyền truy cập" });
            }
            const { id } = req.params;
            const { status } = req.body;
            if (!["Đã duyệt", "Không duyệt"].includes(status)) {
            return res.status(400).json({ message: "Status không hợp lệ" });
            }
            const registration = await workRegistration.findById(id);
            if (!registration) {
            return res.status(404).json({ message: "Đăng ký không tồn tại" });
            }
            registration.status = status;
            await registration.save();
            await Notification.create({
            userId: registration.userId,
            message: `Đăng ký của bạn (${registration.type}) đã được admin: ${status}`,
            type: status === "Đã duyệt" ? "success" : "error",
            });
            res.status(200).json({
            message: `Đăng ký đã được cập nhật trạng thái: ${status}`,
            registration,
            });
    } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Lỗi server" });
        }
    }
}
export default workRegistrationController