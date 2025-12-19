const express = require('express');
const Job = require('../models/Job');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// Apply for job
router.post('/:jobId', authMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user already applied
    const alreadyApplied = job.applicants.some(
      applicant => applicant.user.toString() === req.user._id.toString()
    );

    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Add user to job applicants
    job.applicants.push({ user: req.user._id });
    await job.save();

    // Add job to user's applied jobs
    await User.findByIdAndUpdate(req.user._id, {
      $push: { appliedJobs: job._id }
    });

    res.json({ message: 'Application submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's applied jobs
router.get('/my-applications', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('appliedJobs');
    res.json(user.appliedJobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;