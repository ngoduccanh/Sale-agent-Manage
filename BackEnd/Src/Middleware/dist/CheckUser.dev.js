"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));

var _User = _interopRequireDefault(require("../Models/User.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var checkUser = function checkUser(req, res, next) {
  var authHeader, token, decoded, user;
  return regeneratorRuntime.async(function checkUser$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          authHeader = req.headers.authorization;

          if (authHeader) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.status(401).json({
            message: 'Không có token'
          }));

        case 3:
          token = authHeader.split(' ')[1];
          _context.prev = 4;
          decoded = _jsonwebtoken["default"].verify(token, process.env.JWT_SECRET);
          _context.next = 8;
          return regeneratorRuntime.awrap(_User["default"].findById(decoded.id));

        case 8:
          user = _context.sent;

          if (user) {
            _context.next = 11;
            break;
          }

          return _context.abrupt("return", res.status(404).json({
            message: 'User không tồn tại'
          }));

        case 11:
          req.user = user;
          next();
          _context.next = 18;
          break;

        case 15:
          _context.prev = 15;
          _context.t0 = _context["catch"](4);
          return _context.abrupt("return", res.status(401).json({
            message: 'Token không hợp lệ'
          }));

        case 18:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[4, 15]]);
};

var _default = checkUser;
exports["default"] = _default;
//# sourceMappingURL=CheckUser.dev.js.map
