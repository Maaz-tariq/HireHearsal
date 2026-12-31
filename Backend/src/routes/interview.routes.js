const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const { createRateLimiter } = require("../middlewares/rateLimit.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")

const interviewRouter = express.Router()

const interviewRateLimiter = createRateLimiter({
    prefix: "rl:interview",
    maxRequests: 5,
    windowSeconds: 600
})

const resumePdfRateLimiter = createRateLimiter({
    prefix: "rl:resume-pdf",
    maxRequests: 5,
    windowSeconds: 600
})



/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */
interviewRouter.post("/", authMiddleware.authUser, interviewRateLimiter, upload.single("resume"), interviewController.generateInterViewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)


/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)


/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, resumePdfRateLimiter, interviewController.generateResumePdfController)



module.exports = interviewRouter