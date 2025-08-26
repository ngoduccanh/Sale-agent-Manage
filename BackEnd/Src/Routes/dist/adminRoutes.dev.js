"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _IsAdmin = _interopRequireDefault(require("../Middleware/IsAdmin.js"));

var _workShiftController = _interopRequireDefault(require("../Controllers/workShiftController.js"));

var _WorkController = _interopRequireDefault(require("../Controllers/WorkController.js"));

var _workRegistrationController = _interopRequireDefault(require("../Controllers/workRegistrationController.js"));

var _express = _interopRequireDefault(require("express"));

var _multer = _interopRequireDefault(require("multer"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var storage = _multer["default"].diskStorage({
  destination: function destination(req, file, cb) {
    return cb(null, 'Src/uploads');
  },
  filename: function filename(req, file, cb) {
    return cb(null, Date.now() + '-' + file.originalname);
  }
});

var upload = (0, _multer["default"])({
  storage: storage
});

var adminRouter = _express["default"].Router();

adminRouter.post("/workshift/assign", _IsAdmin["default"], _workShiftController["default"].AssignShift);
adminRouter["delete"]("/workshift/delete", _IsAdmin["default"], _workShiftController["default"].DeleteAssign);
adminRouter.post("/work/update", _IsAdmin["default"], upload.single('image'), _WorkController["default"].UpdateWork);
adminRouter["delete"]("/work/delete/:id", _IsAdmin["default"], _WorkController["default"].DeleteWork);
adminRouter.get("/registration/getAll", _IsAdmin["default"], _workRegistrationController["default"].getall);
adminRouter.put("/registration/:id/approve", _IsAdmin["default"], _workRegistrationController["default"].approveRegistration);
var _default = adminRouter;
exports["default"] = _default;
//# sourceMappingURL=adminRoutes.dev.js.map
