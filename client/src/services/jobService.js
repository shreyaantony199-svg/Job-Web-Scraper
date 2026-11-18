import api from './api';

export const jobService = {
  async searchJobs(params = {}) {
    const response = await api.get('/jobs', { params });
    const data = response.data || {};
    const jobs = Array.isArray(data.jobs) ? data.jobs : (Array.isArray(data.data?.jobs) ? data.data.jobs : []);
    const total = typeof data.total === 'number' ? data.total : (data.data?.total || jobs.length);

    return {
      success: data.success !== false,
      jobs,
      total,
      data: {
        jobs,
        total,
        page: data.page || 1,
        limit: data.limit || 20,
        totalPages: data.totalPages || 1,
        query: data.query || {}
      }
    };
  },

  async getJobById(id) {
    const response = await api.get(`/jobs/${id}`);
    const data = response.data || {};
    return {
      success: data.success !== false,
      data: data.data || data.job || null
    };
  },
};
