import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const ProfilePage = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);

  const fetchMyProjects = async () => {
    try {
      const response = await api.get("/projects", { params: { mine: true } });
      setProjects(response.data.projects);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMyProjects();
  }, []);

  const handleLike = async (projectId) => {
    await api.patch(`/projects/${projectId}/like`);
    fetchMyProjects();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="border border-black bg-surface-100 p-8 shadow-card">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-soft">Profile</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">{user?.fullName}</h1>
            <p className="mt-3 text-sm text-ink-soft">
              {user?.email} • Batch {user?.batchYear} • {user?.role}
            </p>
          </div>
          <div className="flex h-24 w-24 items-center justify-center border border-black bg-accent-yellow text-3xl font-semibold text-black">
            {user?.fullName?.slice(0, 1)}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-ink">Your Projects</h2>
          <p className="text-sm text-ink-soft">{projects.length} submitted</p>
        </div>

        <div className="space-y-5">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} onLike={handleLike} />
          ))}
          {!projects.length && (
            <div className="border border-dashed border-black bg-surface-100 p-10 text-center text-ink-soft shadow-card">
              You have not submitted any projects yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
