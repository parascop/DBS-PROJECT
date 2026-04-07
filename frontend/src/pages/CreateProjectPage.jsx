import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProjectForm from "../components/ProjectForm";
import api from "../services/api";

const CreateProjectPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");

    try {
      await api.post("/projects", formData);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-ink-soft">Create Project</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">Publish something worth sharing.</h1>
        <p className="mt-3 text-sm text-ink-soft">New submissions are visible to admins first and go live once approved.</p>
      </div>

      {error && <div className="mb-5 border border-black bg-[#ffe0d8] px-4 py-3 text-sm text-black">{error}</div>}

      <ProjectForm onSubmit={handleSubmit} loading={loading} submitLabel="Submit Project" />
    </div>
  );
};

export default CreateProjectPage;
