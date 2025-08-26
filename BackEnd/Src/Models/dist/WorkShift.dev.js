"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var WorkShiftSchema = new _mongoose["default"].Schema({
  user: {
    type: _mongoose["default"].Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  day: {
    type: String,
    "enum": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    required: true
  },
  shift: {
    type: String,
    "enum": ["Morning", "Afternoon"],
    required: true
  }
});
WorkShiftSchema.index({
  day: 1,
  shift: 1
});

var WorkShift = _mongoose["default"].model("WorkShift", WorkShiftSchema);

var _default = WorkShift;
exports["default"] = _default;
//# sourceMappingURL=WorkShift.dev.js.map
