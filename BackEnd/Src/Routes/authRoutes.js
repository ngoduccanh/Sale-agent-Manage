import express from 'express';
import userController from '../Controllers/UserController.js';
import checkUser from '../Middleware/CheckUser.js';
import workShiftController from '../Controllers/workShiftController.js';
import workController from '../Controllers/WorkController.js';
import Notification from '../Models/Notification.js';
import NotificationController from '../Controllers/NotificationController.js';
// import isAdmin from '../Middleware/IsAdmin.js';
const router = express.Router();
router.post('/register', userController.register);
router.post('/login', userController.login);
router.post('/CreatUser',checkUser, userController.creatUser)
router.get('/UserInfor',checkUser, userController.UserInfor)
router.get('/GetUser', userController.getAllUsers)
router.get('/User/:userId',userController.GetUserInfo)
router.get('/workShift/all',workShiftController.GetAllShifts)
router.get('/Work/all',workController.GetWork)
router.get('/Notification/get', checkUser, NotificationController.get)
router.post('/Notification/creat', checkUser, NotificationController.creat)
router.put('/Notification/:id/read', checkUser, NotificationController.read)
router.delete("/Notification/:id", checkUser, NotificationController.deleteNotification);

export default router;