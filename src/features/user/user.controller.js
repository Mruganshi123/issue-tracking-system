const userService = require('../user/user.service');
const asyncHandler = require('../../utils/asyncHandler');

exports.createUser = asyncHandler(async (req, res) => {
    const user = await userService.create(req.body, req.file);
    res.status(201).json({ user });
});

exports.getAllUsers = asyncHandler(async (req, res) => {
    const users = await userService.getAll();
    res.status(200).json({ users });
});

exports.getUserById = asyncHandler(async (req, res) => {
    const user = await userService.getById(req.params.id);
    res.status(200).json({ user });
});

exports.updateUser = asyncHandler(async (req, res) => {
    const user = await userService.update(req.params.id, req.body, req.file);
    res.status(200).json({ user });
});

exports.deleteUser = asyncHandler(async (req, res) => {
    await userService.delete(req.params.id);
    res.status(204).send();
});

exports.getCompanyUsers = asyncHandler(async (req, res) => {
    const users = await userService.getUsers(req);
    res.status(200).json({ users });
})