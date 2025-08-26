"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _WorkRegistration = _interopRequireDefault(require("../Models/WorkRegistration.js"));

var _Notification = _interopRequireDefault(require("../Models/Notification.js"));

var _User = _interopRequireDefault(require("../Models/User.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var workRegistrationController = {
  createWorkRegistration: function createWorkRegistration(req, res) {
    var _req$body, type, From, To, shift, reason, newRegistration, admins, adminNotifications;

    return regeneratorRuntime.async(function createWorkRegistration$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _req$body = req.body, type = _req$body.type, From = _req$body.From, To = _req$body.To, shift = _req$body.shift, reason = _req$body.reason;
            newRegistration = new _WorkRegistration["default"]({
              userId: req.user._id,
              type: type,
              From: From,
              To: To,
              shift: type === "Đăng kí ca làm" ? shift : undefined,
              reason: reason,
              status: "Chờ duyệt"
            });
            _context.next = 5;
            return regeneratorRuntime.awrap(newRegistration.save());

          case 5:
            _context.next = 7;
            return regeneratorRuntime.awrap(_User["default"].find({
              role: "admin"
            }));

          case 7:
            admins = _context.sent;
            adminNotifications = admins.map(function (admin) {
              return {
                userId: admin._id,
                message: "".concat(req.user.username, " \u0111\xE3 \u0111\u0103ng k\xFD ").concat(type),
                type: "info"
              };
            });
            _context.next = 11;
            return regeneratorRuntime.awrap(_Notification["default"].insertMany(adminNotifications));

          case 11:
            res.status(201).json({
              message: "Tạo đăng ký thành công",
              data: newRegistration
            });
            _context.next = 18;
            break;

          case 14:
            _context.prev = 14;
            _context.t0 = _context["catch"](0);
            console.error(_context.t0);
            res.status(400).json({
              message: "Lỗi khi tạo đăng ký",
              error: _context.t0.message
            });

          case 18:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[0, 14]]);
  },
  getall: function getall(req, res) {
    var registrations;
    return regeneratorRuntime.async(function getall$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;

            if (!(!req.user || req.user.role !== "admin")) {
              _context2.next = 3;
              break;
            }

            return _context2.abrupt("return", res.status(403).json({
              message: "Bạn không có quyền truy cập"
            }));

          case 3:
            _context2.next = 5;
            return regeneratorRuntime.awrap(_WorkRegistration["default"].find().populate("userId", "username"));

          case 5:
            registrations = _context2.sent;
            res.status(200).json(registrations);
            _context2.next = 13;
            break;

          case 9:
            _context2.prev = 9;
            _context2.t0 = _context2["catch"](0);
            console.error(_context2.t0);
            res.status(500).json({
              message: "Lỗi server"
            });

          case 13:
          case "end":
            return _context2.stop();
        }
      }
    }, null, null, [[0, 9]]);
  },
  getMyRegistrations: function getMyRegistrations(req, res) {
    var userId, registrations;
    return regeneratorRuntime.async(function getMyRegistrations$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            _context3.prev = 0;
            userId = req.user.id;
            _context3.next = 4;
            return regeneratorRuntime.awrap(_WorkRegistration["default"].find({
              userId: userId
            }).populate("userId", "username email").sort({
              createdAt: -1
            }));

          case 4:
            registrations = _context3.sent;
            res.json(registrations);
            _context3.next = 12;
            break;

          case 8:
            _context3.prev = 8;
            _context3.t0 = _context3["catch"](0);
            console.error("Lỗi getMyRegistrations:", _context3.t0);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 12:
          case "end":
            return _context3.stop();
        }
      }
    }, null, null, [[0, 8]]);
  },
  deleteRegistration: function deleteRegistration(req, res) {
    var id, deleted;
    return regeneratorRuntime.async(function deleteRegistration$(_context4) {
      while (1) {
        switch (_context4.prev = _context4.next) {
          case 0:
            _context4.prev = 0;
            id = req.params.id;
            _context4.next = 4;
            return regeneratorRuntime.awrap(_WorkRegistration["default"].findByIdAndDelete(id));

          case 4:
            deleted = _context4.sent;

            if (deleted) {
              _context4.next = 7;
              break;
            }

            return _context4.abrupt("return", res.status(404).json({
              message: "không tìm thấy đăng kí công việc"
            }));

          case 7:
            return _context4.abrupt("return", res.status(200).json({
              message: "Xóa đăng kí công việc thành công",
              deleted: deleted
            }));

          case 10:
            _context4.prev = 10;
            _context4.t0 = _context4["catch"](0);
            console.error("Lỗi khi xóa công việc:", _context4.t0);
            res.status(500).json({
              message: "Lỗi server."
            });

          case 14:
          case "end":
            return _context4.stop();
        }
      }
    }, null, null, [[0, 10]]);
  },
  approveRegistration: function approveRegistration(req, res) {
    var id, status, registration;
    return regeneratorRuntime.async(function approveRegistration$(_context5) {
      while (1) {
        switch (_context5.prev = _context5.next) {
          case 0:
            _context5.prev = 0;

            if (!(!req.user || req.user.role !== "admin")) {
              _context5.next = 3;
              break;
            }

            return _context5.abrupt("return", res.status(403).json({
              message: "Bạn không có quyền truy cập"
            }));

          case 3:
            id = req.params.id;
            status = req.body.status;

            if (["Đã duyệt", "Không duyệt"].includes(status)) {
              _context5.next = 7;
              break;
            }

            return _context5.abrupt("return", res.status(400).json({
              message: "Status không hợp lệ"
            }));

          case 7:
            _context5.next = 9;
            return regeneratorRuntime.awrap(_WorkRegistration["default"].findById(id));

          case 9:
            registration = _context5.sent;

            if (registration) {
              _context5.next = 12;
              break;
            }

            return _context5.abrupt("return", res.status(404).json({
              message: "Đăng ký không tồn tại"
            }));

          case 12:
            registration.status = status;
            _context5.next = 15;
            return regeneratorRuntime.awrap(registration.save());

          case 15:
            _context5.next = 17;
            return regeneratorRuntime.awrap(_Notification["default"].create({
              userId: registration.userId,
              message: "\u0110\u0103ng k\xFD c\u1EE7a b\u1EA1n (".concat(registration.type, ") \u0111\xE3 \u0111\u01B0\u1EE3c admin: ").concat(status),
              type: status === "Đã duyệt" ? "success" : "error"
            }));

          case 17:
            res.status(200).json({
              message: "\u0110\u0103ng k\xFD \u0111\xE3 \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i: ".concat(status),
              registration: registration
            });
            _context5.next = 24;
            break;

          case 20:
            _context5.prev = 20;
            _context5.t0 = _context5["catch"](0);
            console.error(_context5.t0);
            res.status(500).json({
              message: "Lỗi server"
            });

          case 24:
          case "end":
            return _context5.stop();
        }
      }
    }, null, null, [[0, 20]]);
  }
};
var _default = workRegistrationController;
exports["default"] = _default;
//# sourceMappingURL=workRegistrationController.dev.js.map
