import api from "./api.js";

export const uploadDocument = (file, title, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);
  if (title) formData.append("title", title);

  return api.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => {
      if (onProgress) onProgress(Math.round((e.loaded * 100) / e.total));
    },
  });
};

export const pasteText = (title, text) => api.post("/documents/paste", { title, text });

export const getDocuments = (params) => api.get("/documents", { params });
export const getDocumentById = (id) => api.get(`/documents/${id}`);
export const getDocumentStatus = (id) => api.get(`/documents/${id}/status`);
export const deleteDocument = (id) => api.delete(`/documents/${id}`);
export const getStats = () => api.get("/documents/stats/overview");

export const downloadReport = (id) =>
  api.get(`/documents/${id}/report`, { responseType: "blob" });

export const sendChatMessage = (id, message) => api.post(`/documents/${id}/chat`, { message });
export const getChatHistory = (id) => api.get(`/documents/${id}/chat`);
