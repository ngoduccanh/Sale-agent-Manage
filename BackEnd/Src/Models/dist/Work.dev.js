"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var WorkSchema = new _mongoose["default"].Schema({
  title: String,
  assignedTo: {
    type: _mongoose["default"].Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  deadline: Date,
  image: String
});

var Work = _mongoose["default"].model("Work", WorkSchema);

var _default = Work;
exports["default"] = _default;
//# sourceMappingURL=Work.dev.js.map
