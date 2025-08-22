const User = require('../user/user.model');
const bcrypt = require('bcrypt');
const AppError = require('../../utils/appError');
const { generateLoginToken } = require('../../utils/token');
const { generateRefreshToken } = require('../../utils/token');
const company = require('../../constants/company');

exports.register = async (userData) => {
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
        throw new AppError('Email already exists', 400);
    }
    if (userData.password) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        userData.password = hashedPassword;
    }
    const user = await User.create(userData);
    return user;
};

exports.login = async (email, password) => {

    const user = await User.findOne({ email });
    if (!user) {
        throw new AppError('Invalid credentials', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new AppError('Invalid credentials', 401);
    }

    const loginToken = generateLoginToken({
        id: user._id,
        role: user.role,
        company: user.company,
        email: user.email,
    });
    const refreshToken = generateRefreshToken({
        id: user._id,
        role: user.role,
        company: user.company,
        email: user.email,
    });
    return { user, loginToken, refreshToken };
};
