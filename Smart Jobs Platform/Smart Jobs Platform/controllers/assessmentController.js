const Assessment = require('../models/Assessment');
const AssessmentAttempt = require('../models/AssessmentAttempt');
const Application = require('../models/Application');
const Notification = require('../models/Notification');

// @desc    Get assessment for application
exports.getAssessment = async (req, res, next) => {
    try {
        const { applicationId } = req.params;

        const application = await Application.findOne({
            _id: applicationId,
            userId: req.user._id
        }).populate('jobId');

        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        const assessment = await Assessment.findById(application.assessmentId);

        if (!assessment) {
            return res.status(404).json({
                status: 'error',
                message: 'Assessment not found'
            });
        }

        // Check if already attempted
        const existingAttempt = await AssessmentAttempt.findOne({
            userId: req.user._id,
            assessmentId: assessment._id,
            status: { $in: ['completed', 'in_progress'] }
        });

        if (existingAttempt && existingAttempt.status === 'completed') {
            return res.status(400).json({
                status: 'error',
                message: 'You have already completed this assessment'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                assessment: {
                    _id: assessment._id,
                    title: assessment.title,
                    description: assessment.description,
                    duration: assessment.duration,
                    totalMarks: assessment.totalMarks,
                    instructions: assessment.instructions,
                    questionCount: assessment.questions.length
                },
                job: {
                    title: application.jobId.title,
                    company: application.jobId.company
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Start assessment
exports.startAssessment = async (req, res, next) => {
    try {
        const { applicationId } = req.params;

        const application = await Application.findOne({
            _id: applicationId,
            userId: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        const assessment = await Assessment.findById(application.assessmentId);

        if (!assessment) {
            return res.status(404).json({
                status: 'error',
                message: 'Assessment not found'
            });
        }

        // Check for existing in-progress attempt
        let attempt = await AssessmentAttempt.findOne({
            userId: req.user._id,
            assessmentId: assessment._id,
            status: 'in_progress'
        });

        if (!attempt) {
            // Create new attempt
            attempt = await AssessmentAttempt.create({
                userId: req.user._id,
                assessmentId: assessment._id,
                applicationId: application._id,
                ipAddress: req.ip,
                userAgent: req.headers['user-agent']
            });

            // Update application
            application.assessmentStatus = 'in_progress';
            await application.save();
        }

        // Get questions without correct answers
        const questions = assessment.getQuestionsForUser();

        // Randomize if enabled
        if (assessment.randomizeQuestions) {
            questions.sort(() => Math.random() - 0.5);
        }

        res.status(200).json({
            status: 'success',
            data: {
                attemptId: attempt._id,
                questions,
                duration: assessment.duration,
                startedAt: attempt.startedAt
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Save answer
exports.saveAnswer = async (req, res, next) => {
    try {
        const { attemptId } = req.params;
        const { questionId, selectedAnswer } = req.body;

        const attempt = await AssessmentAttempt.findOne({
            _id: attemptId,
            userId: req.user._id,
            status: 'in_progress'
        });

        if (!attempt) {
            return res.status(404).json({
                status: 'error',
                message: 'Assessment attempt not found or already completed'
            });
        }

        // Check if time expired
        const assessment = await Assessment.findById(attempt.assessmentId);
        const timeElapsed = (Date.now() - attempt.startedAt) / 1000;
        
        if (timeElapsed > assessment.duration * 60) {
            attempt.status = 'expired';
            await attempt.save();
            
            return res.status(400).json({
                status: 'error',
                message: 'Assessment time has expired'
            });
        }

        // Update or add answer
        const existingAnswerIndex = attempt.answers.findIndex(
            a => a.questionId.toString() === questionId
        );

        if (existingAnswerIndex > -1) {
            attempt.answers[existingAnswerIndex].selectedAnswer = selectedAnswer;
        } else {
            attempt.answers.push({ questionId, selectedAnswer });
        }

        await attempt.save();

        res.status(200).json({
            status: 'success',
            message: 'Answer saved'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Submit assessment
exports.submitAssessment = async (req, res, next) => {
    try {
        const { attemptId } = req.params;
        const { feedback } = req.body;

        const attempt = await AssessmentAttempt.findOne({
            _id: attemptId,
            userId: req.user._id,
            status: 'in_progress'
        });

        if (!attempt) {
            return res.status(404).json({
                status: 'error',
                message: 'Assessment attempt not found'
            });
        }

        // Submit and calculate score
        await attempt.submit();

        // Add feedback if provided
        if (feedback) {
            attempt.feedback = {
                ...feedback,
                submittedAt: new Date()
            };
            await attempt.save();
        }

        // Get application and job details
        const application = await Application.findById(attempt.applicationId)
            .populate('jobId');

        // Create notification
        await Notification.createNotification({
            userId: req.user._id,
            type: 'assessment_result',
            title: 'Assessment Completed',
            message: `You scored ${attempt.percentage.toFixed(2)}% in the assessment for ${application.jobId.title}`,
            icon: attempt.isPassed ? 'check-circle' : 'info-circle',
            link: `/assessments/${attempt._id}/result`
        });

        res.status(200).json({
            status: 'success',
            message: 'Assessment submitted successfully',
            data: {
                score: attempt.totalScore,
                percentage: attempt.percentage,
                isPassed: attempt.isPassed,
                timeTaken: attempt.timeTaken
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get assessment result
exports.getAssessmentResult = async (req, res, next) => {
    try {
        const { attemptId } = req.params;

        const attempt = await AssessmentAttempt.findOne({
            _id: attemptId,
            userId: req.user._id
        }).populate({
            path: 'assessmentId',
            select: 'title totalMarks passingMarks showResults'
        }).populate({
            path: 'applicationId',
            populate: { path: 'jobId', select: 'title company' }
        });

        if (!attempt) {
            return res.status(404).json({
                status: 'error',
                message: 'Assessment attempt not found'
            });
        }

        if (attempt.status !== 'completed') {
            return res.status(400).json({
                status: 'error',
                message: 'Assessment not yet completed'
            });
        }

        const result = {
            attemptId: attempt._id,
            assessment: {
                title: attempt.assessmentId.title,
                totalMarks: attempt.assessmentId.totalMarks,
                passingMarks: attempt.assessmentId.passingMarks
            },
            job: {
                title: attempt.applicationId.jobId.title,
                company: attempt.applicationId.jobId.company
            },
            score: attempt.totalScore,
            percentage: attempt.percentage,
            isPassed: attempt.isPassed,
            timeTaken: attempt.timeTaken,
            submittedAt: attempt.submittedAt
        };

        // Include detailed answers if showResults is enabled
        if (attempt.assessmentId.showResults) {
            const assessment = await Assessment.findById(attempt.assessmentId);
            result.answers = attempt.answers.map(answer => {
                const question = assessment.questions.id(answer.questionId);
                return {
                    question: question.question,
                    options: question.options,
                    selectedAnswer: answer.selectedAnswer,
                    correctAnswer: question.correctAnswer,
                    isCorrect: answer.isCorrect,
                    marksObtained: answer.marksObtained
                };
            });
        }

        res.status(200).json({
            status: 'success',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's assessment history
exports.getAssessmentHistory = async (req, res, next) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const attempts = await AssessmentAttempt.find({
            userId: req.user._id,
            status: 'completed'
        })
        .populate({
            path: 'applicationId',
            populate: { path: 'jobId', select: 'title company' }
        })
        .sort('-submittedAt')
        .limit(limit * 1)
        .skip((page - 1) * limit);

        const count = await AssessmentAttempt.countDocuments({
            userId: req.user._id,
            status: 'completed'
        });

        // Calculate analytics
        const totalAttempts = attempts.length;
        const passedAttempts = attempts.filter(a => a.isPassed).length;
        const avgScore = totalAttempts > 0 
            ? attempts.reduce((sum, a) => sum + a.percentage, 0) / totalAttempts 
            : 0;

        res.status(200).json({
            status: 'success',
            data: {
                attempts: attempts.map(a => ({
                    attemptId: a._id,
                    job: {
                        title: a.applicationId.jobId.title,
                        company: a.applicationId.jobId.company
                    },
                    score: a.totalScore,
                    percentage: a.percentage,
                    isPassed: a.isPassed,
                    submittedAt: a.submittedAt
                })),
                analytics: {
                    totalAttempts,
                    passedAttempts,
                    avgScore: avgScore.toFixed(2)
                },
                totalPages: Math.ceil(count / limit),
                currentPage: page,
                total: count
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Track suspicious activity
exports.trackActivity = async (req, res, next) => {
    try {
        const { attemptId } = req.params;
        const { type } = req.body;

        const attempt = await AssessmentAttempt.findOne({
            _id: attemptId,
            userId: req.user._id,
            status: 'in_progress'
        });

        if (!attempt) {
            return res.status(404).json({
                status: 'error',
                message: 'Assessment attempt not found'
            });
        }

        if (type === 'tab_switch') {
            attempt.tabSwitchCount += 1;
        }

        attempt.suspiciousActivity.push({
            type,
            timestamp: new Date()
        });

        await attempt.save();

        res.status(200).json({
            status: 'success',
            message: 'Activity tracked'
        });
    } catch (error) {
        next(error);
    }
};
