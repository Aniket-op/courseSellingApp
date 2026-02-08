const jwt = require("jsonwebtoken");
const { User } = require("../Schema/Schema");
const adminAuth = async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization || !authorization.startsWith("Bearer "))
      return res.send({ status: "invalid Authorization or not found" });
    const token = authorization.split(" ")[1];
    const { adminId } = jwt.verify(token, process.env.jwt_secret);
    const admin =await User.findOne({ _id: adminId, role: "admin" });
    if (!admin)
      return res.send({ status: "invalid token or user doesn't exists" });
    req.admin = admin;
    console.log(req.admin);
    next();
  } catch (err) {
    console.error(err);
    res.status(403).send({ status: "Server error: wrong admin authorization" });
  }
};

module.exports = adminAuth;
