// middleware/role.middleware.js

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // 1. req.user auth.middleware-ல இருந்து வருதா check
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login first.",
      });
    }

    // 2. User-ன் role, அனுமதிக்கப்பட்ட roles-ல இருக்கானு பாரு
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. ${allowedRoles.join(" / ")} privileges required.`,
      });
    }

    // 3. அனுமதி இருந்தா அடுத்த controller-க்கு போ
    next();
  };
};

module.exports = authorizeRoles;