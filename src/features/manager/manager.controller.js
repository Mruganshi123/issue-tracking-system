const asyncHandler = require("../../utils/asyncHandler");
const managerService = require("./manager.service");

exports.createManager = asyncHandler(async (req, res) => {
    const manager = await managerService.createManager(req);
    res.status(200).json({ manager })
});

exports.completeProfile = asyncHandler(async (req, res) => {
    const profile = await managerService.completeProfile(req);
    res.status(200).json({ profile });
})

exports.getManagers = asyncHandler(async (req, res) => {
    const managers = await managerService.getManagers(req);
    res.status(200).json({ managers })
})


exports.updateManager = asyncHandler(async (req, res) => {
    const hr = await managerService.update(req)
    res.status(200).json(hr)
})

exports.deleteManager = asyncHandler(async (req, res) => {
    const hr = await managerService.delete(req)
    res.status(200).json(hr)
})