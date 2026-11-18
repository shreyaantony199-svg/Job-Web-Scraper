import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/db.js';

const VALID_STATUSES = ['Applied', 'Under Review', 'Interview', 'Selected', 'Rejected'];

export async function getApplications(req, res, next) {
  try {
    const apps = readData('applications.json', []);
    const userApps = apps.filter(a => a.userId === req.user.id);
    return res.status(200).json({
      success: true,
      data: userApps
    });
  } catch (error) {
    next(error);
  }
}

export async function createApplication(req, res, next) {
  try {
    const { jobId, jobTitle, company, source, notes, status = 'Applied' } = req.body;

    if (!jobTitle || !company) {
      return res.status(400).json({
        success: false,
        message: 'Job title and company name are required.'
      });
    }

    const appStatus = VALID_STATUSES.includes(status) ? status : 'Applied';
    const apps = readData('applications.json', []);

    const newApp = {
      id: uuidv4(),
      userId: req.user.id,
      jobId: jobId || '',
      jobTitle: jobTitle.trim(),
      company: company.trim(),
      source: source || 'Direct Application',
      appliedDate: new Date().toISOString().split('T')[0],
      status: appStatus,
      notes: notes || 'Submitted application via portal.',
      updatedAt: new Date().toISOString()
    };

    apps.unshift(newApp);
    writeData('applications.json', apps);

    return res.status(201).json({
      success: true,
      message: 'Application added to tracker successfully!',
      data: newApp
    });
  } catch (error) {
    next(error);
  }
}

export async function updateApplication(req, res, next) {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const apps = readData('applications.json', []);
    const index = apps.findIndex(a => a.id === id && a.userId === req.user.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Application record not found.'
      });
    }

    if (status && VALID_STATUSES.includes(status)) {
      apps[index].status = status;
    }
    if (notes !== undefined) {
      apps[index].notes = notes;
    }
    apps[index].updatedAt = new Date().toISOString();

    writeData('applications.json', apps);

    return res.status(200).json({
      success: true,
      message: 'Application updated successfully!',
      data: apps[index]
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const { id } = req.params;
    const apps = readData('applications.json', []);
    const filtered = apps.filter(a => !(a.id === id && a.userId === req.user.id));

    if (filtered.length === apps.length) {
      return res.status(404).json({
        success: false,
        message: 'Application record not found.'
      });
    }

    writeData('applications.json', filtered);
    return res.status(200).json({
      success: true,
      message: 'Application removed successfully.'
    });
  } catch (error) {
    next(error);
  }
}

