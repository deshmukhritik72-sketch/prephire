const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  health: () => request('/health'),

  // Jobs
  getJobs: () => request('/jobs'),
  postJob: (jobPayload) =>
    request('/jobs', { method: 'POST', body: JSON.stringify(jobPayload) }),

  // Saved Jobs
  getSavedJobs: () => request('/saved-jobs'),
  toggleSaveJob: (jobId) =>
    request(`/saved-jobs/${encodeURIComponent(jobId)}/toggle`, { method: 'POST' }),

  // Applications
  getApplications: () => request('/applications'),
  applyJob: (payload) =>
    request('/applications', { method: 'POST', body: JSON.stringify(payload) }),
  updateApplicationStatus: (jobId, status) =>
    request(`/applications/${encodeURIComponent(jobId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),
  withdrawApplication: (jobId) =>
    request(`/applications/${encodeURIComponent(jobId)}`, { method: 'DELETE' }),

  // Preparation
  getPrepNotes: () => request('/prep/notes'),
  toggleNoteComplete: (topicId) =>
    request(`/prep/notes/${encodeURIComponent(topicId)}/toggle`, { method: 'POST' }),
  getPrepQuestions: () => request('/prep/questions'),
  answerQuestion: (questionId, payload) =>
    request(`/prep/questions/${encodeURIComponent(questionId)}/answer`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  resetTrackProgress: (trackId) =>
    request(`/prep/progress/${encodeURIComponent(trackId)}`, { method: 'DELETE' }),
  getMockHistory: () => request('/prep/mock-history'),
  submitMockTest: (payload) =>
    request('/prep/mock-submit', { method: 'POST', body: JSON.stringify(payload) }),

  // Companies
  getCompanies: () => request('/companies')
};
