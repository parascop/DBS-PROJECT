import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProjectForm from "../components/ProjectForm";
import api from "../services/api";

const EditProjectPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/projects/${id}`)
      .then((response) => setProject(response.data.project))
      .catch((err) => setError(err.response?.data?.message || "Could not load project"))
      .finally(() => setPageLoading(false));
  }, [id]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");

    try {
      await api.put(`/projects/${id}`, formData);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update project");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return <div className="p-8 text-center text-ink-soft">Loading project...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-ink-soft">Edit Project</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">Refine your project details.</h1>
      </div>

      {error && <div className="mb-5 border border-black bg-[#ffe0d8] px-4 py-3 text-sm text-black">{error}</div>}

      <ProjectForm
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Update Project"
        initialValues={project}
      />
    </div>
  );
};

export default EditProjectPage;
