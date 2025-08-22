const User = require('../user/user.model');
const AppError = require('../../utils/appError');
const { generateToken } = require('../../utils/token');
const bcrypt = require('bcrypt');
const { generatePassword } = require("../../utils/password")

exports.create = async (userData) => {

    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
        throw new AppError('Email already exists', 400);
    }
    if (userData.password) {
        const hashedPassword = await generatePassword(userData.password);

        userData.password = hashedPassword;
    }


    const user = await User.create(userData);
    return user;
};

exports.getAll = async () => {
    return User.find();
};

exports.getById = async (id) => {
    const user = await User.findById(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    return user;
};

exports.update = async (id, updateData) => {
    if (updateData.password) {
        updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    const user = await User.findByIdAndUpdate(id, updateData, { new: true });
    if (!user) {
        throw new AppError('User not found', 404);
    }
    return user;
};

exports.delete = async (id) => {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
};


exports.getUsers = async (req) => {
    const users = await User.find({ company: req.params.companyId });
    if (!users) {
        throw new AppError('User not found', 404);
    }
    return users;
}
