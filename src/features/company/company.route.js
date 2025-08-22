const router = require('express').Router();
const authMiddleware = require('../auth/auth.middleware.js');
const companyController = require('../company/company.controller.js');
const { upload } = require('../../../src/config/multer.js');
const allowedRoles = require('../../middlewares/allowedRoles.middleware.js');
const { roles } = require('../../constants/role.js');
const hrController = require('../hr/hr.controller.js')
const managerController = require("../manager/manager.controller.js")
const issueController = require("../issue/issue.controller.js");

router.post("/register", companyController.register);
router.put("/complete-profile/:token", upload.single("profilePic"), companyController.completeProfile);
router.post("/hr", authMiddleware, allowedRoles(roles.COMPANY_ADMIN), hrController.createHR);
router.get("/hrs", authMiddleware, allowedRoles(roles.COMPANY_ADMIN), hrController.getHrs);
router.put("/hr/:id", authMiddleware, allowedRoles(roles.COMPANY_ADMIN), hrController.updateHr);
router.delete("/hr/:id", authMiddleware, allowedRoles(roles.COMPANY_ADMIN), hrController.deleteHr);
router.get("/managers", authMiddleware, allowedRoles(roles.COMPANY_ADMIN, roles.HR), managerController.getManagers);
router.get(
    "/issues",
    authMiddleware,
    allowedRoles(roles.COMPANY_ADMIN),
    issueController.listCompanyIssues
);



module.exports = router;
