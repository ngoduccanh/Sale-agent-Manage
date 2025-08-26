"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _Notification = _interopRequireDefault(require("../Models/Notification.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var NotificationController = {
  get: function get(req, res) {
    var notifications;
    return regeneratorRuntime.async(function get$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 3;
            return regeneratorRuntime.awrap(_Notification["default"].find({
              userId: req.user._id
            }).sort({
              createdAt: -1
            }));

          case 3:
            notifications = _context.sent;
            res.json(notifications);
            _context.next = 10;
            break;

          case 7:
            _context.prev = 7;
            _context.t0 = _context["catch"](0);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 10:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[0, 7]]);
  },
  creat: function creat(req, res) {
    var _req$body, userId, message, type, notification;

    return regeneratorRuntime.async(function creat$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;
            _req$body = req.body, userId = _req$body.userId, message = _req$body.message, type = _req$body.type;
            _context2.next = 4;
            return regeneratorRuntime.awrap(_Notification["default"].create({
              userId: userId,
              message: message,
              type: type
            }));

          case 4:
            notification = _context2.sent;
            res.json({
              message: "Tạo thông báo thành công!",
              notification: notification
            });
            _context2.next = 11;
            break;

          case 8:
            _context2.prev = 8;
            _context2.t0 = _context2["catch"](0);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 11:
          case "end":
            return _context2.stop();
        }
      }
    }, null, null, [[0, 8]]);
  },
  read: function read(req, res) {
    var notif;
    return regeneratorRuntime.async(function read$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            _context3.prev = 0;
            _context3.next = 3;
            return regeneratorRuntime.awrap(_Notification["default"].findByIdAndUpdate(req.params.id, {
              read: true
            }, {
              "new": true
            }));

          case 3:
            notif = _context3.sent;
            res.json({
              message: "Đã đánh dấu đọc",
              notif: notif
            });
            _context3.next = 10;
            break;

          case 7:
            _context3.prev = 7;
            _context3.t0 = _context3["catch"](0);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 10:
          case "end":
            return _context3.stop();
        }
      }
    }, null, null, [[0, 7]]);
  },
  deleteNotification: function deleteNotification(req, res) {
    var id, notif;
    return regeneratorRuntime.async(function deleteNotification$(_context4) {
      while (1) {
        switch (_context4.prev = _context4.next) {
          case 0:
            _context4.prev = 0;
            id = req.params.id;
            _context4.next = 4;
            return regeneratorRuntime.awrap(_Notification["default"].findByIdAndDelete(id));

          case 4:
            notif = _context4.sent;

            if (notif) {
              _context4.next = 7;
              break;
            }

            return _context4.abrupt("return", res.status(404).json({
              message: "Thông báo không tồn tại"
            }));

          case 7:
            res.status(200).json({
              message: "Xóa thông báo thành công",
              notif: notif
            });
            _context4.next = 14;
            break;

          case 10:
            _context4.prev = 10;
            _context4.t0 = _context4["catch"](0);
            console.error(_context4.t0);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 14:
          case "end":
            return _context4.stop();
        }
      }
    }, null, null, [[0, 10]]);
  }
};
var _default = NotificationController;
exports["default"] = _default;
//# sourceMappingURL=NotificationController.dev.js.map
