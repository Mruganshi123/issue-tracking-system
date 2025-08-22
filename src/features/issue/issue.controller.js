const asyncHandler = require("../../utils/asyncHandler");
const issueService = require("./issue.service");

exports.submitIssue = asyncHandler(async (req, res) => {
    const issue = await issueService.submit(req);
    res.status(200).json(issue);
})

exports.listCompanyIssues = asyncHandler(async (req, res) => {
    const issues = await issueService.listIssues(req);
    res.status(200).json(issues);
})

exports.getAllIssues = asyncHandler(async (req, res) => {
    const issues = await issueService.getAllIssues(req);
    res.status(200).json(issues);
})

exports.getUnassignedIssues = asyncHandler(async (req, res) => {
    const unassignedIssues = await issueService.getUnassignedIssues(req);
    res.status(200).json(unassignedIssues);
})

exports.getIssueById = asyncHandler(async (req, res) => {
    const issue = await issueService.getIssue(req);
    const populatedIssue = await issue.populate("assignedTo");
    res.status(200).json(populatedIssue);
});

exports.assign = asyncHandler(async (req, res) => {
    const issue = await issueService.assign(req);
    res.status(200).json(issue);
})

exports.updateStatus = asyncHandler(async (req, res) => {
    const issue = await issueService.updateStatus(req);
    res.status(200).json(issue);
})

exports.getIssuesByAssignedRole = asyncHandler(async (req, res) => {
    const issues = await issueService.getIssuesByAssignedRole(req);
    res.status(200).json(issues);
});

exports.getAssignedIssueToManager = asyncHandler(async (req, res) => {
    const issue = await issueService.getAssignedIssueToManager(req);
    res.status(200).json(issue);
})

exports.updatedAssignedIssueStatus = asyncHandler(async (req, res) => {
    const issue = await issueService.updatedAssignedIssueStatus(req);
    res.status(200).json(issue);
})

exports.getAssignedIssues = asyncHandler(async (req, res) => {
    const issues = await issueService.getAssignedIssues(req);
    res.status(200).json(issues);
})

exports.getIssuesByStatus = asyncHandler(async (req, res) => {
    const issues = await issueService.getIssuesByStatus(req);
    res.status(200).json(issues);
})

