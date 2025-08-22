const AppError = require("../../utils/appError");
const { verifyToken } = require("../../utils/token");
const Issue = require("./issue.model");
const { issueStatus } = require("../../constants/issueStatus")
const { issuePriority } = require("../../constants/issuePriority");
const { validateEmail } = require("../../utils/validateEmail");
const { addEmailToQueue } = require("../../queue/email.queue");
const User = require("../user/user.model");
const { roles } = require("../../constants/role");
const companyModel = require("../company/company.model");


exports.submit = async (req, res) => {
    const decodeData = verifyToken(req.params.companyToken);
    console.log(decodeData);

    if (!decodeData.compnay) {
        throw new AppError("not from this compnay", 400);
    }

    const { title, description, email } = req.body;
    const status = issueStatus.UNASSIGNED;
    const priority = issuePriority.HIGH;
    const createdBy = email;
    const company = decodeData.compnay;

    validateEmail(email, decodeData.domain);

    const issue = await Issue.create({
        title,
        description,
        status,
        priority,
        createdBy,
        company
    });

    const hrs = await User.find({ role: roles.HR, company: company });

    await Promise.all(
        hrs.map(hr =>
            addEmailToQueue("newIssueSubmitted", {
                to: hr.email,
                subject: "New issue added",
                type: "newIssueSubmitted",
                payload: { issuerName: createdBy }
            })
        )
    );
    return issue;
}


exports.listIssues = async (req, res) => {
    const company = req.params.companyId ?? req.user.company;

    const issues = await Issue.find({ company });
    return issues;
}

exports.getAllIssues = async (req, res) => {
    return await Issue.find({});
}

exports.getUnassignedIssues = async (req, res) => {
    const company = req.params.companyId ?? req.user.company;
    const issues = await Issue.find({ status: issueStatus.UNASSIGNED, company });
    return issues;
}

exports.getIssue = async (req, res) => {

    const company = req.user.company ?? req.params.companyId;
    const issue = await Issue.findById(req.params.id);
    if (!issue) throw new AppError("Issue not found", 404);


    if (issue.company != company) return res.status(401).send("Unauthorized");
    return issue;
}

exports.assign = async (req, res) => {

    const company = await companyModel.findById(req.user.company);
    const issue = await Issue.findById(req.params.id);
    if (issue.status == issueStatus.ASSIGNED) {
        throw new AppError("Issue already assigned ", 400);
    }

    let assignedTo = null;

    console.log(req.body.email);

    // Validate email and get manager
    if (validateEmail(req.body.email, company.domain)) {
        assignedTo = await User.findOne({
            email: req.body.email,
            company: company._id,
            role: { $in: [roles.MANAGER, roles.HR] },
        });
        if (!assignedTo) {
            throw new AppError("user not found with given email", 404);
        }
    }

    // Only assign expected fields

    issue.assignedTo = assignedTo._id,
        issue.status = issueStatus.ASSIGNED

    await issue.save();

    await addEmailToQueue("issueAssigned", {
        to: issue.assignedTo,
        subject: `Issue ${issue.title} Assigned to ${assignedTo.name}`,
        type: "issueAssigned",
        payload: {
            name: await User.findById(assignedTo._id).name,
        }
    })
    return issue;

};

exports.updateStatus = async (req) => {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
        throw new AppError("Issue not found", 404);
    }

    issue.status = req.body.status;
    await issue.save();
    return issue;
}

exports.getIssuesByAssignedRole = async (req) => {
    const user = req.user;
    console.log(user);
    const issues = await Issue.find({ assignedTo: user.id });
    return issues;
}

exports.getAssignedIssueToManager = async (req) => {
    const issue = await Issue.find({ _id: req.params.id, assignedTo: req.user.id });
    return issue;
}
exports.updatedAssignedIssueStatus = async (req) => {
    const issue = await Issue.findById({
        _id: req.params.id,
        assignedTo: req.user.id,
    });
    if (!issue) {
        throw new AppError("Issue not found", 404);
    }

    issue.status = req.body.status;
    await issue.save();

    await addEmailToQueue("issueStatusChange", {
        to: issue.createdBy,
        subject: "issue Status changed",
        type: issueStatusChange,
        payload: {
            userName: await User.findById(issue.createdBy).name,
            staus: issue.stauts
        }
    })
    return issue;
}


exports.getAssignedIssues = async (req) => {
    console.log(req.user);

    const user = req.user;
    console.log(user);
    const issues = await Issue.find({ assignedTo: user.id });
    return issues;
}

exports.getIssuesByStatus = async (req) => {
    console.log(req.params.issueStatus);

    if (req.user.role == roles.MANAGER) {
        const issues = await Issue.find({
            status: req.params.issueStatus,
            assignedTo: req.user.id,
        });
        return issues;
    }
    const issues = await Issue.find({ status: req.params.issueStatus });

    return issues;
}
