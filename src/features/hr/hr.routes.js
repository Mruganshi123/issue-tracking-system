const router = require('express').Router();
const authMiddleware = require('../auth/auth.middleware.js');
const allowedRoles = require('../../middlewares/allowedRoles.middleware.js');
const { roles } = require('../../constants/role.js');
const hrController = require('../hr/hr.controller.js')
const managerController = require('../manager/manager.controller.js')
const issueController = require("../issue/issue.controller.js");

router.put("/complete-profile/:token", hrController.completeProfile);
// router.get("/hrs", authMiddleware, allowedRoles(roles.COMPANY_ADMIN), hrController.getHrs);
router.post(
    "/managers",
    authMiddleware,
    allowedRoles(roles.HR),
    managerController.createManager
);
// router.put("/manager/:id", authMiddleware, allowedRoles(roles.COMPANY_ADMIN, roles.HR), managerController.updateManager);
router.delete("/managers/:id", authMiddleware, allowedRoles(roles.COMPANY_ADMIN, roles.HR), managerController.deleteManager);
router.get("/generate-issue-submission-link", authMiddleware, allowedRoles(roles.HR), hrController.generateIssueSubmissionLink);

router.get("/issues", authMiddleware, allowedRoles(roles.HR), issueController.listCompanyIssues);
router.get(
    "/issues/unassigned",
    authMiddleware,
    allowedRoles(roles.HR),
    issueController.getUnassignedIssues
);

router.get(
    "/issues/assigned",
    authMiddleware,
    allowedRoles(roles.HR),
    issueController.getAssignedIssues
);
router.get("/issues/:id", authMiddleware, allowedRoles(roles.HR), issueController.getIssueById)
router.post("/issues/:id/assign", authMiddleware, allowedRoles(roles.HR), issueController.assign)


module.exports = router;



