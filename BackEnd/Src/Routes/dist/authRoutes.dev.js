"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = _interopRequireDefault(require("express"));

var _UserController = _interopRequireDefault(require("../Controllers/UserController.js"));

var _CheckUser = _interopRequireDefault(require("../Middleware/CheckUser.js"));

var _workShiftController = _interopRequireDefault(require("../Controllers/workShiftController.js"));

var _WorkController = _interopRequireDefault(require("../Controllers/WorkController.js"));

var _Notification = _interopRequireDefault(require("../Models/Notification.js"));

var _NotificationController = _interopRequireDefault(require("../Controllers/NotificationController.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// import isAdmin from '../Middleware/IsAdmin.js';
var router = _express["default"].Router();

router.post('/register', _UserController["default"].register);
router.post('/login', _UserController["default"].login);
router.post('/CreatUser', _CheckUser["default"], _UserController["default"].creatUser);
router.get('/UserInfor', _CheckUser["default"], _UserController["default"].UserInfor);
router.get('/GetUser', _UserController["default"].getAllUsers);
router.get('/User/:userId', _UserController["default"].GetUserInfo);
router.get('/workShift/all', _workShiftController["default"].GetAllShifts);
router.get('/Work/all', _WorkController["default"].GetWork);
router.get('/Notification/get', _CheckUser["default"], _NotificationController["default"].get);
router.post('/Notification/creat', _CheckUser["default"], _NotificationController["default"].creat);
router.put('/Notification/:id/read', _CheckUser["default"], _NotificationController["default"].read);
router["delete"]("/Notification/:id", _CheckUser["default"], _NotificationController["default"].deleteNotification);
var _default = router;
exports["default"] = _default;
//# sourceMappingURL=authRoutes.dev.js.map
