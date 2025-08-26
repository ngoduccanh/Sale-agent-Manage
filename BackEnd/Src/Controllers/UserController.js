import User from '../Models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userController = {
  register: async (req, res) => {
    try {
      const {email, password, role } = req.body;

      if ( !email || !password || !role) {
        console.log("❌ Thiếu dữ liệu!");
        return res.status(400).json({ message: "Vui lòng nhập đủ thông tin" });
      }
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Email đã tồn tại" });
      }
      const newUser = new User({ email, password, role });
      await newUser.save();

      res.status(201).json({ message: "Đăng ký thành công" });
    } catch (err) {
      res.status(500).json({ message: "Lỗi server", error: err.message });
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Email không tồn tại" });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Mật khẩu không đúng" });

      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );
      res.status(200).json({
        message: "Đăng nhập thành công",
        token,
        user: {
          id: user._id,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      res.status(500).json({ message: "Lỗi server", error: err.message });
    }
  },
  creatUser: async (req, res) => {
    const { username, avatar, bio, age, gender, phoneNumber } = req.body;

    if (!username) {
      return res.status(400).json({
        message: "Username không được để trống",
      });
    }
    try {
      const user = req.user; 
      user.username = username;
      user.avatar = avatar || "";
      user.bio = bio || "";
      user.age = Number(age) || null;
      user.gender = gender || "other";
      user.phoneNumber = phoneNumber?.toString() || "";
      await user.save();
      res.status(200).json({
        message: "Tạo hồ sơ thành công",
        user: {
          id: user._id,
          username: user.username,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("❌ Lỗi tạo user:", error);
      res.status(500).json({ message: "Lỗi server" });
    }
  },
   UserInfor: async (req, res) => {
      try {
        const user = req.user; 
        if (!user) {
          return res.status(404).json({ message: "Không tìm thấy người dùng" });
        }
    const profileCreated = user.username?.trim() 
    
        res.json({
          profileCreated: !!profileCreated,
          user: {
            email: user.email,
            username: user.username,
            avatar: user.avatar,
            age: user.age,
            gender: user.gender,
            bio: user.bio,
            role: user.role,
            phoneNumber: user.phoneNumber,
          },
        });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Lỗi khi lấy thông tin user" });
      }
  },
  getAllUsers: async(req,res) =>{
        try {
          const users = await User.find()
          res.json(users);
        } catch (err) {
          res.status(500).json({ error: 'Lỗi khi lấy users' });
        }},
  GetUserInfo: async(req, res) =>{
   try {
        const { userId } = req.params;
        const user = await User.findById(userId);
        if (!user) {
          return res.status(404).json({ error: 'Không tìm thấy người dùng' });
        }
        return res.status(200).json({
          success: true,
          user,
        });
      } catch (err) {
        console.error('Lỗi GetUserInfor:', err);
        return res.status(500).json({ error: 'Lỗi server' });
      }
    }
};
export default userController;