const chatService = require('./chat.service');
const asyncHandler = require("../../utils/asyncHandler")

exports.getIssueComments = asyncHandler(async (req, res) => {
    const comments = await chatService.getComments(req);
    res.status(200).json(comments);
});