const companyService = require('../company/company.service');
const asyncHandler = require("../../utils/asyncHandler");
const userService = require("../user/user.service");
const authService = require("../auth/auth.service");
const { roles } = require('../../constants/role');

exports.register = asyncHandler(async (req, res) => {
    const company = await companyService.register(req.body);
    res.status(201).json({ company });
});

exports.getAllCompany = asyncHandler(async (req, res) => {
    const company = await companyService.getAll();
    res.status(200).json({ company });
});

exports.getPendingCompany = asyncHandler(async (req, res) => {
    console.log("getPendingCompany");
    const company = await companyService.getPending();
    res.status(200).json({ company });
});

exports.approveCompany = asyncHandler(async (req, res) => {
    const data = await companyService.approve(req);
    res.status(200).json({ data });
});

exports.rejectCompany = asyncHandler(async (req, res) => {
    const company = await companyService.reject(req);
    res.status(200).json({ company });
});

exports.completeProfile = asyncHandler(async (req, res) => {
    const data = await companyService.completeProfile(req, req.file);
    res.status(200).json({ data });
});

exports.getCompany = asyncHandler(async (req, res) => {
    const data = await companyService.getCompanyById(req);
    res.status(200).json({ data });
});



