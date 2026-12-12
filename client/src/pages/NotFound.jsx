import React from "react";
import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";

const NotFound = () => (
  <MainLayout>
    <div className="flex flex-col items-center justify-center gap-4 py-32 text-center">
      <FileQuestion className="h-12 w-12 text-slate-600" />
      <h1 className="text-3xl font-bold text-white">404 — Page Not Found</h1>
      <p className="text-slate-500">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-2">Back to Home</Link>
    </div>
  </MainLayout>
);

export default NotFound;
