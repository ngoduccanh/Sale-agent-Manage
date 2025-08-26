"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = _interopRequireDefault(require("express"));

var _workRegistrationController = _interopRequireDefault(require("../Controllers/workRegistrationController.js"));

var _CheckUser = _interopRequireDefault(require("../Middleware/CheckUser.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var userRouter = _express["default"].Router();

userRouter.post('/registration/create', _CheckUser["default"], _workRegistrationController["default"].createWorkRegistration);
userRouter.get('/registration/getMyRegistrations', _CheckUser["default"], _workRegistrationController["default"].getMyRegistrations);
userRouter["delete"]('/registration/delete/:id', _CheckUser["default"], _workRegistrationController["default"].deleteRegistration);
var _default = userRouter;
exports["default"] = _default;
//# sourceMappingURL=userRoutes.dev.js.map
