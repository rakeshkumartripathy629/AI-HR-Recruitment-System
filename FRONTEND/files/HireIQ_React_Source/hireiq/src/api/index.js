import axios from "axios";

// ======================================================
// BASE URL
// ======================================================

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1";

// ======================================================
// AXIOS INSTANCE
// ======================================================

const api = axios.create({
  baseURL: BASE_URL,

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
  },
});

// ======================================================
// REQUEST INTERCEPTOR
// ======================================================

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("hireiq_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

// ======================================================
// RESPONSE INTERCEPTOR
// ======================================================

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    // ==================================================
    // UNAUTHORIZED
    // ==================================================

    if (error.response?.status === 401) {
      localStorage.removeItem("hireiq_token");

      localStorage.removeItem("hireiq_user");

      window.location.href = "/login";
    }

    // ==================================================
    // SERVER ERROR
    // ==================================================

    if (error.response?.status === 500) {
      console.error("Server Error");
    }

    return Promise.reject(error.response?.data || error);
  },
);

// ======================================================
// AUTH API
// ======================================================

export const authAPI = {
  // LOGIN
  login: (data) => api.post("/auth/login", data),

  // REGISTER
  register: (data) => api.post("/auth/register", data),

  // PROFILE
  profile: () => api.get("/auth/profile"),

  // LOGOUT
  logout: () => {
    localStorage.removeItem("hireiq_token");

    localStorage.removeItem("hireiq_user");
  },
};

// ======================================================
// RESUME API
// ======================================================

export const resumeAPI = {
  // UPLOAD RESUME
  upload: async (file) => {
    const formData = new FormData();

    formData.append("resume", file);

    return api.post(
      "/resumes/upload",

      formData,

      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
  },

  // GET ALL RESUMES
  list: () => api.get("/resumes/get-all"),

  // GET RESUME BY ID
  getById: (id) => api.get(`/resumes/${id}`),

  // DELETE RESUME
  delete: (id) => api.delete(`/resumes/${id}`),
};

// ======================================================
// ATS API
// ======================================================

export const atsAPI = {
  evaluate: (resumeId, jobDescription) =>
    api.post(
      "/ats/evaluate",

      {
        resumeId,
        jobDescription,
      },
    ),
};

// ======================================================
// INTERVIEW API
// ======================================================

export const interviewAPI = {
  // CREATE INTERVIEW
  create: (candidateId, resumeId) =>
    api.post(
      "/interviews/create",

      {
        candidateId,
        resumeId,
      },
    ),

  // SUBMIT ANSWER
  submitAnswer: (interviewId, question, answer) =>
    api.post(
      "/interviews/submit-answer",

      {
        interviewId,
        question,
        answer,
      },
    ),

  // GET INTERVIEW
  getById: (id) => api.get(`/interviews/${id}`),

  // LIST INTERVIEWS
  list: () => api.get("/interviews"),
};

// ======================================================
// EMBEDDING API
// ======================================================

export const embeddingAPI = {
  search: (query) =>
    api.post(
      "/embeddings/search",

      {
        query,
      },
    ),
};

// ======================================================
// AI / RAG API
// ======================================================

export const ragAPI = {
  search: (query) =>
    api.post(
      "/ai/recruiter-rag",

      {
        query,
      },
    ),
};

// ======================================================
// JOB API
// ======================================================

export const jobAPI = {
  // CREATE JOB
  create: (data) => api.post("/jobs/create", data),

  // LIST JOBS
  list: () => api.get("/jobs"),

  // GET JOB
  getById: (id) => api.get(`/jobs/${id}`),

  // UPDATE JOB
  update: (id, data) => api.put(`/jobs/${id}`, data),

  // DELETE JOB
  delete: (id) => api.delete(`/jobs/${id}`),
};

// ======================================================
// ORGANIZATION / RECRUITER API
// ======================================================

export const orgAPI = {
  // CREATE ORGANIZATION
  create: (data) =>
    api.post(
      "/recruiter/organization/create",

      data,
    ),

  // UPDATE ORGANIZATION
  update: (id, data) =>
    api.put(
      `/recruiter/organization/${id}`,

      data,
    ),

  // GET PIPELINE
  pipeline: () => api.get("/recruiter/pipeline"),

  // SHORTLIST CANDIDATE
  shortlist: (candidateId, jobId) =>
    api.post(
      "/recruiter/shortlist",

      {
        candidateId,
        jobId,
      },
    ),

  // MOVE TO INTERVIEW
  moveToInterview: (candidateId) =>
    api.post(
      "/recruiter/move-to-interview",

      {
        candidateId,
      },
    ),

  // HIRING DECISION
  decide: (candidateId, decision) =>
    api.post(
      "/recruiter/hiring-decision",

      {
        candidateId,
        decision,
      },
    ),
};

// ======================================================
// ANALYTICS API
// ======================================================

export const analyticsAPI = {
  dashboard: () => api.get("/analytics/dashboard"),

  funnel: () => api.get("/analytics/funnel"),

  reports: () => api.get("/analytics/reports"),
};

// ======================================================
// NOTIFICATION API
// ======================================================

export const notifAPI = {
  // SEND INVITE
  sendInvite: (candidateId, interviewId) =>
    api.post(
      "/notifications/send-invite",

      {
        candidateId,
        interviewId,
      },
    ),

  // SEND RESULT
  sendResult: (candidateId, result) =>
    api.post(
      "/notifications/result",

      {
        candidateId,
        result,
      },
    ),
};

// ======================================================
// HEALTH API
// ======================================================

export const healthAPI = {
  check: () => api.get("/health"),
};

// ======================================================
// EXPORT
// ======================================================

export default api;
