const { verifyToken } = require("../../utils/token");

module.exports = (req, res, next) => {
    const authHeadder = req.headers.authorization;
    if (!authHeadder || !authHeadder.startsWith("Bearer")) {
        return res.status(401).json({ message: "Authentication required" });
    };

    const token = authHeadder.split(" ")[1];
    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Token is invalid or expired" });
    }
}
