import Notification from "../Models/Notification.js"; 
const NotificationController ={
    get: async(req,res) =>{
         try {
            const notifications = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 });
            res.json(notifications);
        } catch (err) {
            res.status(500).json({ error: "Lỗi server" });
        }
    },
    creat: async(req,res) =>{
       try {
            const { userId, message, type } = req.body;
            const notification = await Notification.create({ userId, message, type });
            res.json({ message: "Tạo thông báo thành công!", notification });
        } catch (err) {
            res.status(500).json({ error: "Lỗi server" });
        } 
    },
    read: async(req,res) =>{
        try {
            const notif = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
            res.json({ message: "Đã đánh dấu đọc", notif });
        } catch (err) {
            res.status(500).json({ error: "Lỗi server" });
        }
    },
    deleteNotification: async (req, res) => {
    try {
        const { id } = req.params;
        const notif = await Notification.findByIdAndDelete(id);

        if (!notif) {
        return res.status(404).json({ message: "Thông báo không tồn tại" });
        }

        res.status(200).json({ message: "Xóa thông báo thành công", notif });
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: "Lỗi server" });
        }
    }
}
export default NotificationController