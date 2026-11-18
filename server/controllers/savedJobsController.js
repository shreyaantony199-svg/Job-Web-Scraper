import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/db.js';

export async function getSavedJobs(req, res, next) {
  try {
    const savedJobs = readData('savedJobs.json', []);
    const userSaved = savedJobs.filter(s => s.userId === req.user.id);
    return res.status(200).json({
      success: true,
      data: userSaved
    });
  } catch (error) {
    next(error);
  }
}

export async function saveJob(req, res, next) {
  try {
    const { job } = req.body;
    if (!job || !job.id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job data provided.'
      });
    }

    const savedJobs = readData('savedJobs.json', []);
    const existingIndex = savedJobs.findIndex(s => s.userId === req.user.id && s.jobId === String(job.id));

    if (existingIndex !== -1) {
      return res.status(200).json({
        success: true,
        message: 'Job is already saved.',
        data: savedJobs[existingIndex]
      });
    }

    const newSaved = {
      id: uuidv4(),
      userId: req.user.id,
      jobId: String(job.id),
      job: {
        id: String(job.id),
        title: job.title,
        company: job.company,
        companyLogo: job.companyLogo,
        location: job.location,
        salary: job.salary,
        experience: job.experience,
        jobType: job.jobType,
        workMode: job.workMode,
        source: job.source,
        sourceUrl: job.sourceUrl,
        originalUrl: job.originalUrl || job.sourceUrl,
        postedDate: job.postedDate
      },
      savedAt: new Date().toISOString()
    };

    savedJobs.unshift(newSaved);
    writeData('savedJobs.json', savedJobs);

    return res.status(201).json({
      success: true,
      message: 'Job saved successfully!',
      data: newSaved
    });
  } catch (error) {
    next(error);
  }
}

export async function removeSavedJob(req, res, next) {
  try {
    const { jobId } = req.params;
    const savedJobs = readData('savedJobs.json', []);

    const filtered = savedJobs.filter(s => !(s.userId === req.user.id && (s.id === jobId || s.jobId === jobId)));

    if (filtered.length === savedJobs.length) {
      return res.status(404).json({
        success: false,
        message: 'Saved job not found.'
      });
    }

    writeData('savedJobs.json', filtered);
    return res.status(200).json({
      success: true,
      message: 'Job removed from saved list.'
    });
  } catch (error) {
    next(error);
  }
}

