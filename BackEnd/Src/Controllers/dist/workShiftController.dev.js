"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _WorkShift = _interopRequireDefault(require("../Models/WorkShift.js"));

var _Notification = _interopRequireDefault(require("../Models/Notification.js"));

var _User = _interopRequireDefault(require("../Models/User.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var workShiftController = {
  AssignShift: function AssignShift(req, res) {
    var shifts, errors, success, users, _iteratorNormalCompletion, _didIteratorError, _iteratorError, _iterator, _step, item, user, day, shift, existing, newShift, notifications;

    return regeneratorRuntime.async(function AssignShift$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            shifts = req.body;

            if (Array.isArray(shifts)) {
              _context.next = 4;
              break;
            }

            return _context.abrupt("return", res.status(400).json({
              message: "Dữ liệu gửi lên phải là mảng"
            }));

          case 4:
            errors = [];
            success = [];
            _context.next = 8;
            return regeneratorRuntime.awrap(_User["default"].find({
              role: "user"
            }));

          case 8:
            users = _context.sent;
            _iteratorNormalCompletion = true;
            _didIteratorError = false;
            _iteratorError = undefined;
            _context.prev = 12;
            _iterator = shifts[Symbol.iterator]();

          case 14:
            if (_iteratorNormalCompletion = (_step = _iterator.next()).done) {
              _context.next = 40;
              break;
            }

            item = _step.value;
            user = item.user, day = item.day, shift = item.shift;

            if (!(!user || !day || !shift)) {
              _context.next = 20;
              break;
            }

            errors.push({
              item: item,
              error: "Thiếu thông tin user/day/shift"
            });
            return _context.abrupt("continue", 37);

          case 20:
            _context.prev = 20;
            _context.next = 23;
            return regeneratorRuntime.awrap(_WorkShift["default"].findOne({
              user: user,
              day: day,
              shift: shift
            }));

          case 23:
            existing = _context.sent;

            if (!existing) {
              _context.next = 27;
              break;
            }

            errors.push({
              item: item,
              error: "Đã phân ca"
            });
            return _context.abrupt("continue", 37);

          case 27:
            newShift = new _WorkShift["default"]({
              user: user,
              day: day,
              shift: shift
            });
            _context.next = 30;
            return regeneratorRuntime.awrap(newShift.save());

          case 30:
            success.push(newShift);
            _context.next = 37;
            break;

          case 33:
            _context.prev = 33;
            _context.t0 = _context["catch"](20);
            errors.push({
              item: item,
              error: _context.t0.message
            });
            console.error("Lỗi khi lưu ca:", _context.t0);

          case 37:
            _iteratorNormalCompletion = true;
            _context.next = 14;
            break;

          case 40:
            _context.next = 46;
            break;

          case 42:
            _context.prev = 42;
            _context.t1 = _context["catch"](12);
            _didIteratorError = true;
            _iteratorError = _context.t1;

          case 46:
            _context.prev = 46;
            _context.prev = 47;

            if (!_iteratorNormalCompletion && _iterator["return"] != null) {
              _iterator["return"]();
            }

          case 49:
            _context.prev = 49;

            if (!_didIteratorError) {
              _context.next = 52;
              break;
            }

            throw _iteratorError;

          case 52:
            return _context.finish(49);

          case 53:
            return _context.finish(46);

          case 54:
            notifications = users.map(function (u) {
              return {
                userId: u._id,
                message: "Admin vừa phân ca mới. Hãy kiểm tra lịch của bạn!",
                type: "info"
              };
            });
            _context.next = 57;
            return regeneratorRuntime.awrap(_Notification["default"].insertMany(notifications));

          case 57:
            return _context.abrupt("return", res.status(207).json({
              message: "Kết quả phân ca và thông báo đã gửi",
              successCount: success.length,
              errorCount: errors.length,
              success: success,
              errors: errors
            }));

          case 60:
            _context.prev = 60;
            _context.t2 = _context["catch"](0);
            console.error("Lỗi phân ca:", _context.t2);
            res.status(500).json({
              error: "Lỗi server"
            });

          case 64:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[0, 60], [12, 42, 46, 54], [20, 33], [47,, 49, 53]]);
  },
  GetAllShifts: function GetAllShifts(req, res) {
    var shifts;
    return regeneratorRuntime.async(function GetAllShifts$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;
            _context2.next = 3;
            return regeneratorRuntime.awrap(_WorkShift["default"].find().populate("user", "username"));

          case 3:
            shifts = _context2.sent;
            res.json(shifts);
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
  DeleteAssign: function DeleteAssign(req, res) {
    return regeneratorRuntime.async(function DeleteAssign$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            _context3.prev = 0;
            _context3.next = 3;
            return regeneratorRuntime.awrap(_WorkShift["default"].deleteMany({}));

          case 3:
            res.status(200).json({
              message: 'Đã xoá toàn bộ phân ca.'
            });
            _context3.next = 10;
            break;

          case 6:
            _context3.prev = 6;
            _context3.t0 = _context3["catch"](0);
            console.error(_context3.t0);
            res.status(500).json({
              message: 'Lỗi server khi xoá phân ca.'
            });

          case 10:
          case "end":
            return _context3.stop();
        }
      }
    }, null, null, [[0, 6]]);
  }
};
var _default = workShiftController;
exports["default"] = _default;
//# sourceMappingURL=workShiftController.dev.js.map
