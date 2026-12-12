import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import * as documentService from "../services/documentService.js";

const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(false);

  const fetchDocuments = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await documentService.getDocuments(params);
      setDocuments(data.documents);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load documents");
    } finally {
      setLoading(false);
    }
  }, []);

  const removeDocument = useCallback(async (id) => {
    try {
      await documentService.deleteDocument(id);
      setDocuments((prev) => prev.filter((d) => d._id !== id));
      toast.success("Document deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete document");
    }
  }, []);

  return { documents, pagination, loading, fetchDocuments, removeDocument };
};

export default useDocuments;
