const jwt = require('jsonwebtoken');
const { User } = require('../Schema/Schema');

const auth = async (req, res, next) => {
    try {
        const { authorization } = req.headers;
        if (!authorization || !authorization.startsWith('Bearer ')) return res.send({ status: "invalid token or token not found" });
        const token = authorization.split(' ')[1];
        const verifyToken = jwt.verify(token, process.env.jwt_secret);
        const user = await User.findOne({ _id: verifyToken.userId });
        if (!user) {
            return res.send({ status: "invalid token or user doesn't exists" });
        }
        req.user = user;
        console.log(user);
        next();
    } catch (err) {
        console.log(err);
        res.send({ status: "Server Error unauthorized" });
    }
}

module.exports = { auth };