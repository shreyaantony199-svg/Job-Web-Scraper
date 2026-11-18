import * as jobService from '../services/jobService.js';

export async function searchJobs(req, res, next) {
  try {
    const {
      keyword = '',
      role = '',
      location = '',
      jobType = '',
      workMode = '',
      experience = '',
      salary = '',
      datePosted = '',
      sort = 'relevance',
      page = 1,
      limit = 20,
      results_per_page
    } = req.query;

    const searchKeyword = keyword || role;
    const results = await jobService.searchJobs({
      keyword: searchKeyword,
      location,
      jobType,
      workMode,
      experience,
      salary,
      datePosted,
      sort,
      page,
      limit: results_per_page || limit
    });

    return res.status(200).json({
      success: true,
      query: results.query,
      total: results.total,
      jobs: results.jobs,
      page: results.page,
      limit: results.limit,
      totalPages: results.totalPages
    });
  } catch (error) {
    next(error);
  }
}

export async function getJobById(req, res, next) {
  try {
    const { id } = req.params;
    const job = await jobService.getJobById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found or no longer available.'
      });
    }

    return res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    next(error);
  }
}
