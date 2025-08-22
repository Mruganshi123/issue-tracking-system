const router = require('express').Router();
const issueController = require('./issue.controller');
const chatController = require("../chat/chat.controller");
const authMiddleware = require("../auth/auth.middleware");
const allowedRoles = require("../../middlewares/allowedRoles.middleware")
const { roles } = require("../../constants/role")

router.get("/:issueId/comments", authMiddleware, allowedRoles(roles.HR, roles.MANAGER), chatController.getIssueComments)
router.get(
    "/:issueStatus",
    authMiddleware,
    allowedRoles(roles.COMPANY_ADMIN, roles.HR, roles.MANAGER),
    issueController.getIssuesByStatus
);
router.post("/:companyToken", issueController.submitIssue);
router.put("/:id/status", authMiddleware, allowedRoles(roles.HR), issueController.updateStatus)


module.exports = router;