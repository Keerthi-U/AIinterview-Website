// Thin wrappers around every backend endpoint.
import api from './client'

export const authApi = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me'),
}

export const profileApi = {
  get: () => api.get('/profile'),
  update: (data) => api.put('/profile', data),
}

export const skillsApi = {
  list: () => api.get('/skills'),
  add: (name, proficiency = 50) => api.post('/skills', { name, proficiency }),
  remove: (id) => api.delete(`/skills/${id}`),
  listEducation: () => api.get('/education'),
  addEducation: (degree, institution, year) =>
    api.post('/education', { degree, institution, year }),
  removeEducation: (id) => api.delete(`/education/${id}`),
}

export const interviewApi = {
  // type: 'mock-interview' | 'hr-interview' | 'technical-interview'
  start: (type, role) => api.get(`/${type}/start`, { params: { role } }),
  submit: (type, role, answers) =>
    api.post(`/${type}/submit`, { role, answers }),
}

export const assessmentApi = {
  start: (topic) => api.get('/assessment/start', { params: { topic } }),
  submit: (topic, responses) => api.post('/assessment/submit', { topic, responses }),
}

export const aptitudeApi = {
  start: () => api.get('/aptitude/start'),
  submit: (responses) => api.post('/aptitude/submit', { responses }),
}

export const resumeApi = {
  analyzeText: (text, role) =>
    api.post('/resume/analyze', { text, role }),
  analyzeFile: (file, role) => {
    const form = new FormData()
    form.append('file', file)
    if (role) form.append('role', role)
    return api.post('/resume/analyze', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

export const careerApi = {
  recommend: (skills) =>
    api.get('/career', { params: skills ? { skills: skills.join(',') } : {} }),
}

export const dashboardApi = {
  get: () => api.get('/dashboard'),
}

export const faqApi = {
  list: () => api.get('/faq'),
}

export const contactApi = {
  submit: (data) => api.post('/contact', data),
}
