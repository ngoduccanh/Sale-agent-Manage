"use strict";

var _express = _interopRequireDefault(require("express"));

var _dotenv = _interopRequireDefault(require("dotenv"));

var _cors = _interopRequireDefault(require("cors"));

var _Data = _interopRequireDefault(require("./Src/Confic/Data.js"));

var _authRoutes = _interopRequireDefault(require("./Src/Routes/authRoutes.js"));

var _adminRoutes = _interopRequireDefault(require("./Src/Routes/adminRoutes.js"));

var _userRoutes = _interopRequireDefault(require("./Src/Routes/userRoutes.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

_dotenv["default"].config();

var app = (0, _express["default"])();
(0, _Data["default"])();
app.use((0, _cors["default"])());
app.use(_express["default"].json());
app.use('/auth', _authRoutes["default"]);
app.use('/admin', _adminRoutes["default"]);
app.use('/user', _userRoutes["default"]);
app.use('/uploads', _express["default"]["static"]('Src/uploads'));
var PORT = process.env.PORT || 5000;
app.listen(PORT, function () {
  console.log("\uD83D\uDE80 Server running at http://localhost:".concat(PORT));
});
//# sourceMappingURL=index.dev.js.map
