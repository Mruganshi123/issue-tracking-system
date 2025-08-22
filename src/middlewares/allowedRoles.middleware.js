module.exports = function (...allowedRoles) {
    return async function (req, res, next) {
        const role = await req.user.role;
        if (allowedRoles.includes(role)) {
            next();
        }
        else {
            res.status(403).send({ message: "You are not authorized to access this resource" });
        }
    }
}
