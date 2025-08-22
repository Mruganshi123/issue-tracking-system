const Chat = require("./chat.model");
const Issue = require("../issue/issue.model");

exports.getComments = async (req) => {
    const issueId = req.params.issueId;
    const user = req.user;

    // Manager access restriction
    if (user.role === 'MANAGER') {
        const issue = await Issue.findOne({ _id: issueId, assignedTo: user._id });

        if (!issue) {
            const err = new Error("Unauthorized: Issue not assigned to you");
            err.statusCode = 403;
            throw err;
        }
    }

    const comments = await Chat.find({ issue: issueId }).populate([
        { path: 'sender', select: 'name email' },
        { path: 'reciever', select: 'name email' }
    ]);

    return comments;
};
