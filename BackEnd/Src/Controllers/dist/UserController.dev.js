"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _User = _interopRequireDefault(require("../Models/User.js"));

var _bcryptjs = _interopRequireDefault(require("bcryptjs"));

var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var userController = {
  register: function register(req, res) {
    var _req$body, email, password, role, existingUser, newUser;

    return regeneratorRuntime.async(function register$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _req$body = req.body, email = _req$body.email, password = _req$body.password, role = _req$body.role;

            if (!(!email || !password || !role)) {
              _context.next = 5;
              break;
            }

            console.log("❌ Thiếu dữ liệu!");
            return _context.abrupt("return", res.status(400).json({
              message: "Vui lòng nhập đủ thông tin"
            }));

          case 5:
            _context.next = 7;
            return regeneratorRuntime.awrap(_User["default"].findOne({
              email: email
            }));

          case 7:
            existingUser = _context.sent;

            if (!existingUser) {
              _context.next = 10;
              break;
            }

            return _context.abrupt("return", res.status(400).json({
              message: "Email đã tồn tại"
            }));

          case 10:
            newUser = new _User["default"]({
              email: email,
              password: password,
              role: role
            });
            _context.next = 13;
            return regeneratorRuntime.awrap(newUser.save());

          case 13:
            res.status(201).json({
              message: "Đăng ký thành công"
            });
            _context.next = 19;
            break;

          case 16:
            _context.prev = 16;
            _context.t0 = _context["catch"](0);
            res.status(500).json({
              message: "Lỗi server",
              error: _context.t0.message
            });

          case 19:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[0, 16]]);
  },
  login: function login(req, res) {
    var _req$body2, email, password, user, isMatch, token;

    return regeneratorRuntime.async(function login$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;
            _req$body2 = req.body, email = _req$body2.email, password = _req$body2.password;
            _context2.next = 4;
            return regeneratorRuntime.awrap(_User["default"].findOne({
              email: email
            }));

          case 4:
            user = _context2.sent;

            if (user) {
              _context2.next = 7;
              break;
            }

            return _context2.abrupt("return", res.status(400).json({
              message: "Email không tồn tại"
            }));

          case 7:
            _context2.next = 9;
            return regeneratorRuntime.awrap(_bcryptjs["default"].compare(password, user.password));

          case 9:
            isMatch = _context2.sent;

            if (isMatch) {
              _context2.next = 12;
              break;
            }

            return _context2.abrupt("return", res.status(400).json({
              message: "Mật khẩu không đúng"
            }));

          case 12:
            token = _jsonwebtoken["default"].sign({
              id: user._id,
              role: user.role
            }, process.env.JWT_SECRET, {
              expiresIn: '1d'
            });
            res.status(200).json({
              message: "Đăng nhập thành công",
              token: token,
              user: {
                id: user._id,
                email: user.email,
                role: user.role
              }
            });
            _context2.next = 19;
            break;

          case 16:
            _context2.prev = 16;
            _context2.t0 = _context2["catch"](0);
            res.status(500).json({
              message: "Lỗi server",
              error: _context2.t0.message
            });

          case 19:
          case "end":
            return _context2.stop();
        }
      }
    }, null, null, [[0, 16]]);
  },
  CreatUser: function CreatUser(req, res) {
    var _req$body3, username, avatar, bio, age, gender, phoneNumber, user;

    return regeneratorRuntime.async(function CreatUser$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            _req$body3 = req.body, username = _req$body3.username, avatar = _req$body3.avatar, bio = _req$body3.bio, age = _req$body3.age, gender = _req$body3.gender, phoneNumber = _req$body3.phoneNumber;

            if (username) {
              _context3.next = 3;
              break;
            }

            return _context3.abrupt("return", res.status(400).json({
              message: "username không được để trống"
            }));

          case 3:
            _context3.prev = 3;
            user = req.user;
            user.username = username;
            user.age = Number(age);
            user.gender = gender || "other";
            user.avatar = avatar || "";
            user.phoneNumber = Number(phoneNumber);
            user.bio = bio || "";
            _context3.next = 13;
            return regeneratorRuntime.awrap(user.save());

          case 13:
            res.status(200).json({
              message: "Tạo hồ sơ thành công",
              user: {
                id: user._id,
                username: user.username
              }
            });
            _context3.next = 20;
            break;

          case 16:
            _context3.prev = 16;
            _context3.t0 = _context3["catch"](3);
            console.error(_context3.t0);
            res.status(500).json({
              error: "Lỗi hệ thống"
            });

          case 20:
          case "end":
            return _context3.stop();
        }
      }
    }, null, null, [[3, 16]]);
  }
};
var _default = userController;
exports["default"] = _default;
//# sourceMappingURL=UserController.dev.js.map
