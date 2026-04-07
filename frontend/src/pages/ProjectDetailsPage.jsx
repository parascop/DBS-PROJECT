import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/projects/${id}`);
        setProject(response.data.project);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load project details");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleLike = async () => {
    try {
      await api.patch(`/projects/${id}/like`);
      const response = await api.get(`/projects/${id}`);
      setProject(response.data.project);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update appreciation");
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-ink-soft">Loading project details...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-ink-soft">{error}</div>;
  }

  if (!project) {
    return <div className="p-8 text-center text-ink-soft">Project not found.</div>;
  }

  const likedByUser = project.likes?.includes(user?.id);
  const createdDate = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric"
      })
    : "Recently";

  return (
    <div className="bg-transparent">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-[30px] border border-black/10 bg-[#fffdf8] p-8 shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">Project Details</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-black">{project.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="rounded-full border border-black/10 bg-white px-3 py-2">Created {createdDate}</span>
            <span className="rounded-full border border-black/10 bg-white px-3 py-2">Batch {project.student?.batchYear}</span>
            <span
              className={`rounded-full border px-3 py-2 font-semibold uppercase tracking-[0.14em] ${
                project.approvalStatus === "approved"
                  ? "border-[#a8d8ab] bg-[#edf9ee] text-black"
                  : project.approvalStatus === "rejected"
                    ? "border-[#efc0b4] bg-[#fff1ec] text-black"
                    : "border-[#ead595] bg-[#fff8de] text-black"
              }`}
            >
              {project.approvalStatus}
            </span>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <main className="space-y-6">
            <section className="rounded-[30px] border border-black/10 bg-[#fffdf8] p-6 shadow-card">
              <h2 className="font-display text-2xl font-bold text-slate-900">About this project</h2>
              <p className="mt-4 text-base leading-8 text-slate-700">{project.description}</p>
            </section>

            <section className="rounded-[30px] border border-black/10 bg-[#fffdf8] p-6 shadow-card">
              <h2 className="font-display text-2xl font-bold text-slate-900">Stack and categories</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack?.map((tag) => (
                  <span key={tag} className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-black">
                    {tag}
                  </span>
                ))}
                {project.categories?.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-black/10 bg-[#f6f1e8] px-3 py-1 text-xs font-semibold text-black"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </section>
          </main>

          <aside className="space-y-6">
            <section className="rounded-[30px] border border-black/10 bg-[#fffdf8] p-6 shadow-card">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">Creator</p>
              <div className="mt-4 flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/10 bg-[#f6f1e8] text-lg font-semibold text-black">
                  {project.student?.fullName?.slice(0, 1) || "S"}
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-900">{project.student?.fullName}</p>
                  <p className="text-sm text-slate-600">{project.student?.email}</p>
                </div>
              </div>
              <Link
                to={`/students/${project.student?._id}`}
                className="mt-5 inline-block rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black transition hover:border-black hover:bg-black hover:text-white"
              >
                View student profile
              </Link>
            </section>

            <section className="rounded-[30px] border border-black/10 bg-[#fffdf8] p-6 shadow-card">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>{project.likes?.length || 0} appreciations</span>
                <span>{project.techStack?.length || 0} technologies</span>
              </div>
              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleLike}
                  disabled={!user}
                  className={`rounded-full border px-4 py-3 text-sm font-semibold transition ${
                    likedByUser ? "border-black bg-black text-white" : "border-black/15 bg-white text-black hover:border-black"
                  } ${!user ? "cursor-not-allowed opacity-60" : ""}`}
                >
                  {likedByUser ? "Appreciated" : "Appreciate project"}
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-black/15 px-4 py-3 text-center text-sm font-semibold text-black transition hover:border-black hover:bg-black hover:text-white"
                >
                  Open GitHub repository
                </a>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
