const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const globalErrorHandler = require("./src/middlewares/globalErrorHandler");
const companyRoutes = require("./src/features/company/company.route");
const adminRoutes = require("./src/features/admin/admin.routes");
const authRoutes = require("./src/features/auth/auth.routes");
const authMiddleware = require("./src/features/auth/auth.middleware");
const allowedRoles = require("./src/middlewares/allowedRoles.middleware");
const hrRoutes = require("./src/features/hr/hr.routes");
const managerRoutes = require("./src/features/manager/manager.routes");
const issueRoutes = require("./src/features/issue/issue.routes");



app.use("/api/companies", companyRoutes);
app.use("/api/admin", authMiddleware, allowedRoles('admin'), adminRoutes);
app.use("/api/user", authRoutes);
app.use("/api/hr", hrRoutes);
app.use("/api/manager", managerRoutes);
app.use("/api/issues", issueRoutes);
app.use(globalErrorHandler);
module.exports = app;