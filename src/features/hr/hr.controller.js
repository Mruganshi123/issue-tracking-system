const asyncHandler = require("../../utils/asyncHandler")
const hrService = require("./hr.service")

exports.createHR = asyncHandler(async (req, res) => {
    const hr = await hrService.createHR(req);
    res.status(201).json(hr)
});

exports.completeProfile = asyncHandler(async (req, res) => {
    const profile = await hrService.completeProfile(req)
    res.status(200).json(profile);
})

exports.getHrs = asyncHandler(async (req, res) => {
    const hrs = await hrService.getHrs(req)
    res.status(200).json(hrs)
});

exports.updateHr = asyncHandler(async (req, res) => {
    const hr = await hrService.updateHr(req)
    res.status(200).json(hr)
})

exports.deleteHr = asyncHandler(async (req, res) => {
    const hr = await hrService.deleteHr(req)
    res.status(200).json(hr)
})

exports.generateIssueSubmissionLink = asyncHandler(async (req, res) => {
    const link = await hrService.generateSubmissionLink(req)
    res.status(200).json(link)
})