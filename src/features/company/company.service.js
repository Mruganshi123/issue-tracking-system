const Company = require("../company/company.model");
const companyStatus = require("../../constants/company");
const AppError = require("../../utils/appError");
const { addEmailToQueue } = require("../../queue/email.queue.js")
const { generateLoginToken } = require("../../utils/token.js");
const { verifyToken } = require("../../utils/token.js");
const { create } = require("../user/user.service.js");
const { roles } = require("../../constants/role")
const { generatePassword } = require("../../utils/password.js");





exports.register = async (companyData) => {

    const alreadyExists = await Company.findOne({ email: companyData.email });
    if (alreadyExists) throw new AppError("Email already exists", 400);

    companyData.status = companyStatus.PENDING;
    const company = await Company.create(companyData);
    await addEmailToQueue("registration", {
        to: company.email,
        subject: "thanks for registering",
        type: "registration",
        payload: {
            companyName: company.name,

        },
    });

    await addEmailToQueue("newCompanyRegistration", {
        to: "admin@gmail.com",
        subject: "new company registered",
        type: "newCompanyRegistration",
        payload: {
            companyName: company.name,
        },
    });

    return company;
}

exports.getAll = async () => {
    return Company.find();
}


exports.getPending = async () => {
    console.log("getPending");
    return await Company.findOne({ status: companyStatus.PENDING })
}

exports.approve = async (req) => {
    console.log(req.params.companyId);

    const existingCompany = await Company.findById(req.params.companyId);
    if (!existingCompany) {
        throw new AppError("company not found", 400)
    }
    if (existingCompany.status === companyStatus.APPROVED) {
        throw new AppError("company already approved", 400);
    }
    const company = await Company.findByIdAndUpdate(req.params.companyId, { status: companyStatus.APPROVED }, { new: true });


    const token = generateLoginToken({
        _id: company._id,
        name: company.name,
        email: company.email,
        status: company.status
    });


    const setupUrl = `http://localhost:5000/company/complete-profile/${token}`


    await addEmailToQueue("companyApproved", {
        to: company.email,
        subject: "Company Approved",
        type: "companyApproved",
        payload: {
            companyName: company.name,
            setupUrl
        },
    });
    return { company, setupUrl };
}

exports.reject = async (req) => {
    const company = await Company.findById(req.params.companyId);
    if (!company) {
        throw new AppError("company not found", 400)
    }
    if (company.status === companyStatus.REJECTED) {
        throw new AppError("company already rejected", 400)
    }
    company.status = companyStatus.REJECTED;
    await company.save();


    await addEmailToQueue("companyReject", {
        to: company.email,
        subject: "Company Rejected",
        type: "companyReject",
        payload: {
            companyName: company.name,
        },
    });
    return company;
}


exports.completeProfile = async (req, file) => {
    const incomingToken = req.params.token;

    const companyData = verifyToken(incomingToken);


    if (file && file.filename) {
        companyData.profilePic = file.filename;
    } else {

        throw new AppError("profile pic is required", 400);
    }
    const company = await Company.findById(companyData._id);
    if (!company) {
        throw new AppError("company not found", 400)
    }
    if (company.status == companyStatus.ACTIVE) {
        throw new AppError("company already active", 400);
    } else if (company.status != companyStatus.APPROVED) {
        throw new AppError("company not approved", 400)
    }


    company.status = companyStatus.ACTIVE;
    company.domain = req.body.domain;
    const userData = {
        name: companyData.name,
        email: companyData.email,
        password: req.body.password,
        company: company._id,
        role: roles.COMPANY_ADMIN,
    };
    const user = await create(userData)
    if (!user) {
        throw new AppError("user not found", 400)
    }

    await company.save();
    return { company, user }
}

exports.getCompanyById = async (req) => {
    const company = await Company.findById(req.params.companyId);
    if (!company) {
        throw new AppError('compnay not found', 404);
    }

    return company;
}