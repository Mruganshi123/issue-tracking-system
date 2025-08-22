
const authMiddleware = require("../auth/auth.middleware");
const managerController = require("./manager.controller");
const express = require("express");
const allowedRolesMiddleware = require("../../middlewares/allowedRoles.middleware");
const { roles } = require("../../constants/role");
const router = express.Router();
const issueController = require("../issue/issue.controller")


router.put("/complete-profile/:token", managerController.completeProfile)
router.get(
    "/issues",
    authMiddleware,
    allowedRolesMiddleware(roles.MANAGER),
    issueController.getIssuesByAssignedRole
);

router.get(
    "/issues/:id",
    authMiddleware,
    allowedRolesMiddleware(roles.MANAGER),
    issueController.getAssignedIssueToManager
);
router.put(
    "/issues/:id/status",
    authMiddleware,
    allowedRolesMiddleware(roles.MANAGER),
    issueController.updatedAssignedIssueStatus
);

module.exports = router;