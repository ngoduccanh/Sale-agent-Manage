"use strict";

var _express = _interopRequireDefault(require("express"));

var _mongoose = _interopRequireDefault(require("mongoose"));

var _dotenv = _interopRequireDefault(require("dotenv"));

var _cors = _interopRequireDefault(require("cors"));

var _authRoutes = _interopRequireDefault(require("./Src/Routes/authRoutes"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

_dotenv["default"].config();

var app = (0, _express["default"])();
app.use((0, _cors["default"])());
app.use(_express["default"].json());
app.use('/api/auth', _authRoutes["default"]);

_mongoose["default"].connect(process.env.MONGO_URL).then(function () {
  app.listen(process.env.PORT, function () {
    return console.log("Server running at http://localhost:".concat(process.env.PORT));
  });
})["catch"](function (err) {
  return console.log(err);
});
//# sourceMappingURL=server.dev.js.map
