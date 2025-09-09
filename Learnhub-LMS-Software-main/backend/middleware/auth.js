// middleware/auth.js

const jwt = require("jsonwebtoken");
require("dotenv").config();

// ---------- helpers ----------
function getToken(req) {
  // Prefer Authorization header: "Bearer <token>"
  const authHeader = req.get("Authorization") || req.get("authorization");
  if (authHeader && /^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, "").trim();
  }
  // Fallbacks
  if (req.cookies?.token) return req.cookies.token;
  if (req.body?.token) return req.body.token;
  if (req.query?.token) return req.query.token;
  return null;
}

// ---------- AUTH ----------
exports.auth = (req, res, next) => {
  try {
    const token = getToken(req);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token is missing",
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // { id, email, accountType, iat, exp }
    } catch (err) {
      // Token present but invalid/expired
      return res.status(401).json({
        success: false,
        message:
          err?.name === "TokenExpiredError"
            ? "Token has expired"
            : "Invalid token",
        error: err.message,
      });
    }

    return next();
  } catch (error) {
    console.error("Error while validating token:", error);
    return res.status(500).json({
      success: false,
      message: "Error while validating token",
      error: error.message,
    });
  }
};

// ---------- ROLE GUARDS ----------
exports.isStudent = (req, res, next) => {
  try {
    if (!req.user || req.user.accountType !== "Student") {
      return res.status(403).json({
        success: false,
        message: "Access denied: Students only",
      });
    }
    return next();
  } catch (error) {
    console.error("Error in isStudent middleware:", error);
    return res.status(500).json({
      success: false,
      message: "Error while checking Student access",
      error: error.message,
    });
  }
};

exports.isInstructor = (req, res, next) => {
  try {
    if (!req.user || req.user.accountType !== "Instructor") {
      return res.status(403).json({
        success: false,
        message: "Access denied: Instructors only",
      });
    }
    return next();
  } catch (error) {
    console.error("Error in isInstructor middleware:", error);
    return res.status(500).json({
      success: false,
      message: "Error while checking Instructor access",
      error: error.message,
    });
  }
};

exports.isAdmin = (req, res, next) => {
  try {
    if (!req.user || req.user.accountType !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied: Admins only",
      });
    }
    return next();
  } catch (error) {
    console.error("Error in isAdmin middleware:", error);
    return res.status(500).json({
      success: false,
      message: "Error while checking Admin access",
      error: error.message,
    });
  }
};
