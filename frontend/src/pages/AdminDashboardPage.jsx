import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import api from "../services/api";

const AdminDashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending");

  const fetchProjects = async () => {
    try {
      const response = await api.get("/projects", {
        params: {
          approvalStatus: statusFilter
        }
      });
      setProjects(response.data.projects);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [statusFilter]);

  const handleApproval = async (projectId, approvalStatus) => {
    await api.patch(`/projects/${projectId}/approval`, { approvalStatus });
    fetchProjects();
  };

  const handleLike = async (projectId) => {
    await api.patch(`/projects/${projectId}/like`);
    fetchProjects();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="border border-black bg-surface-100 p-8 shadow-card">
        <p className="text-sm uppercase tracking-[0.3em] text-ink-soft">Admin Dashboard</p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-ink">Review submitted projects.</h1>
            <p className="mt-3 text-sm text-ink-soft">Approve, reject, and moderate the student project pipeline.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["pending", "approved", "rejected"].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`border border-black px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] ${
                  statusFilter === status ? "bg-accent-pink text-black" : "bg-white text-black"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-8 space-y-5">
        {projects.map((project) => (
          <ProjectCard
            key={project._id}
            project={project}
            onLike={handleLike}
            showAdminActions
            onApproval={handleApproval}
          />
        ))}
        {!projects.length && (
          <div className="border border-dashed border-black bg-surface-100 p-10 text-center text-ink-soft shadow-card">
            No projects found for the selected moderation state.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
