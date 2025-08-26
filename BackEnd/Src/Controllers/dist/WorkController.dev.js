"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _Work = _interopRequireDefault(require("../Models/Work.js"));

var _Notification = _interopRequireDefault(require("../Models/Notification.js"));

var _multer = _interopRequireDefault(require("multer"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var workController = {
  UpdateWork: function UpdateWork(req, res) {
    var _req$body, title, assignedTo, deadline, image, newWork;

    return regeneratorRuntime.async(function UpdateWork$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _req$body = req.body, title = _req$body.title, assignedTo = _req$body.assignedTo, deadline = _req$body.deadline;
            image = req.file ? req.file.filename : null;
            newWork = new _Work["default"]({
              title: title,
              assignedTo: assignedTo,
              deadline: deadline,
              image: image
            });
            _context.next = 6;
            return regeneratorRuntime.awrap(newWork.save());

          case 6:
            _context.next = 8;
            return regeneratorRuntime.awrap(_Notification["default"].create({
              userId: assignedTo,
              message: "B\u1EA1n \u0111\u01B0\u1EE3c giao c\xF4ng vi\u1EC7c: \"".concat(title, "\""),
              type: "info"
            }));

          case 8:
            res.status(201).json({
              message: "Công việc đã được tạo",
              work: newWork
            });
            _context.next = 15;
            break;

          case 11:
            _context.prev = 11;
            _context.t0 = _context["catch"](0);
            console.error(_context.t0);
            res.status(500).json({
              error: "Đã xảy ra lỗi khi tạo công việc"
            });

          case 15:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[0, 11]]);
  },
  GetWork: function GetWork(req, res) {
    var works;
    return regeneratorRuntime.async(function GetWork$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;
            _context2.next = 3;
            return regeneratorRuntime.awrap(_Work["default"].find().populate("assignedTo", "username"));

          case 3:
            works = _context2.sent;
            res.json(works);
            _context2.next = 10;
            break;

          case 7:
            _context2.prev = 7;
            _context2.t0 = _context2["catch"](0);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 10:
          case "end":
            return _context2.stop();
        }
      }
    }, null, null, [[0, 7]]);
  },
  DeleteWork: function DeleteWork(req, res) {
    var id, deleted;
    return regeneratorRuntime.async(function DeleteWork$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            _context3.prev = 0;
            id = req.params.id;
            _context3.next = 4;
            return regeneratorRuntime.awrap(_Work["default"].findByIdAndDelete(id));

          case 4:
            deleted = _context3.sent;

            if (deleted) {
              _context3.next = 7;
              break;
            }

            return _context3.abrupt("return", res.status(404).json({
              message: "Không tìm thấy công việc."
            }));

          case 7:
            res.status(200).json({
              message: "Đã xóa công việc thành công."
            });
            _context3.next = 14;
            break;

          case 10:
            _context3.prev = 10;
            _context3.t0 = _context3["catch"](0);
            console.error("Lỗi khi xóa công việc:", _context3.t0);
            res.status(500).json({
              message: "Lỗi server."
            });

          case 14:
          case "end":
            return _context3.stop();
        }
      }
    }, null, null, [[0, 10]]);
  }
};
var _default = workController;
exports["default"] = _default;
//# sourceMappingURL=WorkController.dev.js.map
