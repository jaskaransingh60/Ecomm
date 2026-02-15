import jwt from "jsonwebtoken";
const auth = (req, res, next) => {
  try {
    const token =
      req.cookies.accessToken || req.header.authorization?.split(" ")[1]; // [Bearer, token]
    if (!token) {
      return res.status(401).json({
        message: "Provide  token",
        error: true,
        success: false,
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_ACCESS_TOKEN);
    if (!decoded) {
      return res.status(401).json({
        message: "Unauthorized Access",
        error: true,
        success: false,
      });
    }
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized",
      error: true,
      success: false,
    });
  }
};
export default auth;
