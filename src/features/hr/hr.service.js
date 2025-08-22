const Company = require("../company/company.model");
const { roles } = require("../../constants/role");
const { addEmailToQueue } = require("../../queue/email.queue");
const AppError = require("../../utils/appError");
const User = require("../user/user.model")
const { generateLoginToken, verifyToken } = require("../../utils/token");
const companyModel = require("../company/company.model");
const { generatePassword } = require("../../utils/password");
const { validateEmail } = require("../../utils/validateEmail");


exports.createHR = async (req) => {
    const exits = await User.findOne({ email: req.body.email })
    if (exits) {
        throw new AppError("email already exists", 400);
    }
    const company = await Company.findById(req.user.company);
    if (req.body.email) {
        if (validateEmail(req.body.email, company.domain)) {
            req.email = req.body.email;
        }
    }
    req.role = roles.HR;
    req.company = company;
    const hr = await User.create(req);
    const token = generateLoginToken({
        _id: hr._id,
        compnay: hr.company,
        email: hr.email,
        role: hr.role
    });
    const setupUrl = `http://localhost:5000/api/hr/complete-profile/${token}`

    const compnay = await companyModel.findById(hr.company)
    await addEmailToQueue('HrCreated', {
        to: hr.email,
        subject: "HR created",
        type: "HrCreated",
        payload: {
            companyName: compnay.name,
            setupUrl

        }
    })
    return { hr, setupUrl };
}


exports.completeProfile = async (req) => {
    const hrData = verifyToken(req.params.token);
    const hr = await User.findOne({ _id: hrData._id })
    if (!hr) {
        throw new AppError("Invalid Token", 400);
    }
    req.body.password = await generatePassword(req.body.password)
    return await User.findOneAndUpdate(
        { _id: hrData._id },
        req.body,
        { new: true, runValidators: true }
    );

}

exports.getHrs = async (req) => {
    const compnay = req.user.company
    const hr = await User.find({ company: compnay, role: roles.HR })
    return hr;
}

exports.updateHr = async (req) => {
    const hr = await User.findById(req.params.id);
    if (!hr) {
        throw new AppError("Invalid Token", 400);
    }
    if (req.body.password) {
        req.body.password = await generatePassword(req.body.password)
    }

    return await User.findOneAndUpdate(
        { _id: hr._id },
        req.body,
        { new: true, runValidators: true }
    );
}

exports.deleteHr = async (req) => {
    const hr = await User.findByIdAndDelete(req.params.id);
    if (!hr) {
        throw new AppError("hr not found", 400);
    }
    return hr;
}

exports.generateSubmissionLink = async (req) => {
    const company = await Company.findById(req.user.company);
    if (!company) {
        throw new AppError("company not found", 400);
    }

    const token = generateLoginToken({
        compnay: company._id,
        email: company.email,
        domain: company.domain
    });

    const link = `http://localhost:5000/api/open/issues/${token}`
    company.issueSubmissionLink = link;
    await company.save();
    return link;
}
