const router = require('express').Router();
const authMiddleware = require('../auth/auth.middleware.js');
const userController = require('../user/user.controller.js');
const { upload } = require('../../../src/config/multer.js');

router.get("/", authMiddleware, userController.getAllUsers);
router.get("/:id", authMiddleware, userController.getUserById);
router.put("/:id", authMiddleware, userController.updateUser);
router.delete("/:id", authMiddleware, userController.deleteUser);

module.exports = router;
