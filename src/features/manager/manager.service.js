const User = require("./../user/user.model");
const { verifyToken } = require("../../utils/token");
const AppError = require("../../utils/appError");
const { roles } = require("../../constants/role");
const { generateLoginToken } = require("../../utils/token");
const Company = require("../company/company.model");
const { addEmailToQueue } = require("../../queue/email.queue");
const { generatePassword } = require("../../utils/password");
const { validateEmail } = require("../../utils/validateEmail");

exports.createManager = async (req) => {
    const exits = await User.findOne({ email: req.body.email })
    if (exits) {
        throw new AppError("email already exists", 400);
    }
    const company = await Company.findById(req.user.company);
    if (!company) {
        throw new AppError("company not found", 400);
    }
    req.body.company = company;
    if (req.body.email) {
        if (validateEmail(req.body.email, company.domain)) {
            req.body.email = req.body.email;
        }
    }
    req.body.role = roles.MANAGER


    const manager = await User.create(req.body);
    const token = generateLoginToken({
        _id: manager._id,
        compnay: manager.company,
        email: manager.email,
        role: manager.role
    });
    const setupUrl = `http://localhost:5000/api/manager/complete-profile/${token}`

    const compnay = await Company.findById(manager.company)
    await addEmailToQueue("managerCreated", {
        to: manager.email,
        subject: "Manager created",
        type: "managerCreated",
        payload: {
            companyName: compnay.name,
            setupUrl,
        },
    });
    return { manager, setupUrl };
}

exports.completeProfile = async (req) => {
    const managerData = verifyToken(req.params.token);
    const manager = await User.findOne({ _id: managerData._id })
    if (!manager) {
        throw new AppError("Invalid Token", 400);
    }
    req.body.password = await generatePassword(req.body.password)
    return await User.findOneAndUpdate(
        { _id: managerData._id },
        req.body,
        { new: true, runValidators: true }
    );
}

exports.getManagers = async (req) => {
    const company = req.user.company;
    if (!company) {
        throw new AppError("company not found", 404);
    }
    const managers = await User.find({ company: company, role: roles.MANAGER });
    return managers;
}

exports.update = async (req) => {
    const manager = await User.findById(req.params.id);
    if (!manager) {
        throw new AppError("Invalid Token", 400);
    }
    if (req.body.password) {
        req.body.password = await generatePassword(req.body.password)
    }

    return await User.findOneAndUpdate(
        { _id: manager._id },
        req.body,
        { new: true, runValidators: true }
    );
}

exports.delete = async (req) => {
    const manager = await User.findByIdAndDelete(req.params.id);
    if (!manager) {
        throw new AppError("manager not found", 400);
    }
    return manager;
}