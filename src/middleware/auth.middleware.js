const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt");

const verifyToken = (req, res, next) => {
  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Access token required",
      });
    }

    const token =
      authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Invalid token format",
      });
    }

    const decoded = jwt.verify(
      token,
      jwtConfig.secret
    );

    req.user = {
      userId: decoded.userId,
      roleId: decoded.roleId,
      email: decoded.email,
      role: decoded.role,
    };

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });

  }
};

module.exports = verifyToken;