"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var workRegistrationSchema = new _mongoose["default"].Schema({
  userId: {
    type: _mongoose["default"].Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  type: {
    type: String,
    "enum": ["Đăng kí ca làm", "Đăng kí tăng ca", "Đăng kí nghỉ phép"],
    required: true
  },
  From: {
    type: Date,
    required: true
  },
  To: {
    type: Date,
    required: true
  },
  shift: {
    type: String,
    "enum": ["morning", "afternoon"],
    required: function required() {
      return this.type === "Đăng kí ca làm";
    }
  },
  reason: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    "default": Date.now
  },
  status: {
    type: String,
    "enum": ["Chờ duyệt", "Đã duyệt", "Không duyệt"],
    "default": "Chờ duyệt"
  }
});

var workRegistration = _mongoose["default"].model('workRegistration', workRegistrationSchema);

var _default = workRegistration;
exports["default"] = _default;
//# sourceMappingURL=WorkRegistration.dev.js.map
