import api from './api';

export const savedJobsService = {
  async getSavedJobs() {
    const response = await api.get('/saved-jobs');
    return response.data;
  },

  async saveJob(job) {
    const response = await api.post('/saved-jobs', { job });
    return response.data;
  },

  async removeSavedJob(jobId) {
    const response = await api.delete(`/saved-jobs/${jobId}`);
    return response.data;
  },
};

