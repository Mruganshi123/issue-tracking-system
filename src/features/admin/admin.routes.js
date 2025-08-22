const express = require('express');
const router = express.Router();
// const adminController = require('../controllers/admin.controller');
const companyController = require("../company/company.controller");
const userController = require("../user/user.controller");
const authMiddleware = require('../auth/auth.middleware');
// const authMiddleware = require("../auth/auth.middleware");
// const allowedRoles = require("../../middlewares/allowedRoles.middleware");
// const { roles } = require("../../constants/role");
const issueController = require("../issue/issue.controller");



router.get('/companies', companyController.getAllCompany);
router.get("/companies/pending", companyController.getPendingCompany);
router.get("/companies/:companyId", companyController.getCompany);

router.post("/companies/:companyId/approve", companyController.approveCompany);
router.post("/companies/:companyId/reject", companyController.rejectCompany);
router.get("/users", userController.getAllUsers);
router.get("/users/:companyId", userController.getCompanyUsers);
router.get("/issues", issueController.getAllIssues);
router.get("/issues/:companyId", issueController.listCompanyIssues)

module.exports = router;