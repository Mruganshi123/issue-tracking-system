const AppError = require("./appError");

exports.validateEmail = (email, companyDomain) => {
    const emailDomain = email.split("@")[1];
    console.log(emailDomain, companyDomain);
    if (emailDomain !== companyDomain) {
        throw new AppError("Invalid email", 400);
    }
    return true;
}