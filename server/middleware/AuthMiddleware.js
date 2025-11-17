import jwt from "jsonwebtoken";

const AuthMIddleware = (req, res, next) => {
  try {
    const { token } = req.cookies;
    console.log(token);
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log("decoded token:", decoded);
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export default AuthMIddleware;
