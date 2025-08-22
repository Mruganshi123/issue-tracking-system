const authService = require('./auth.service');
const asyncHandler = require('../../utils/asyncHandler');

exports.register = asyncHandler(async (req, res) => {
    const user = await authService.register(req.body);
    res.status(201).json({ user });
});

exports.login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const { user, loginToken, refreshToken } = await authService.login(email, password);
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
    })

    res.status(200).json({ user, loginToken });
});
