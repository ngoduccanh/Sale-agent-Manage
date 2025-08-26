"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var isAdmin = function isAdmin(req, res, next) {
  var authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({
    message: 'Không có token'
  });
  var token = authHeader.split(' ')[1];

  try {
    var decoded = _jsonwebtoken["default"].verify(token, process.env.JWT_SECRET);

    if (decoded.role !== 'admin') {
      return res.status(403).json({
        message: 'Bạn không phải admin'
      });
    }

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Token không hợp lệ'
    });
  }
};

var _default = isAdmin;
exports["default"] = _default;
//# sourceMappingURL=IsAdmin.dev.js.map
