import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import api from "../services/api";

const StudentProfilePage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentProfile = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/students/${id}`);
        setStudent(response.data.student);
        setProjects(response.data.projects);
        setSelectedProjectId(response.data.projects[0]?._id || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentProfile();
  }, [id]);

  const handleLike = async (projectId) => {
    try {
      await api.patch(`/projects/${projectId}/like`);
      const response = await api.get(`/students/${id}`);
      setStudent(response.data.student);
      setProjects(response.data.projects);
    } catch (error) {
      console.error(error);
    }
  };

  const selectedProject = projects.find((project) => project._id === selectedProjectId) || null;

  if (loading) {
    return <div className="p-8 text-center text-ink-soft">Loading student profile...</div>;
  }

  if (!student) {
    return <div className="p-8 text-center text-ink-soft">Student profile not found.</div>;
  }

  return (
    <div className="bg-transparent">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-8">
        <aside className="space-y-5">
          <section className="rounded-[30px] border border-black/10 bg-surface-100 p-6 shadow-card">
            <div className="flex h-20 w-20 items-center justify-center rounded-[24px] border border-black/10 bg-accent-yellow text-3xl font-semibold text-black">
              {student.fullName?.slice(0, 1)}
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">{student.fullName}</h1>
            <p className="mt-2 text-sm text-ink-soft">{student.email}</p>
            <div className="mt-5 space-y-3 text-sm text-ink-soft">
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3">Batch Year: {student.batchYear}</div>
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3">Role: {student.role}</div>
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3">Projects: {projects.length}</div>
            </div>
          </section>

          <section className="rounded-[30px] border border-black/10 bg-surface-100 p-5 shadow-card">
            <h2 className="font-display text-lg font-bold text-ink">Project List</h2>
            <div className="mt-4 space-y-3">
              {projects.map((project) => (
                <button
                  key={project._id}
                  type="button"
                  onClick={() => setSelectedProjectId(project._id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    selectedProjectId === project._id
                      ? "border-black bg-accent-pink shadow-card"
                      : "border-black/10 bg-white hover:border-black/40 hover:bg-accent-yellow"
                  }`}
                >
                  <p className="font-semibold text-ink">{project.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {project.techStack?.slice(0, 3).join(", ") || "Project details"}
                  </p>
                </button>
              ))}
              {!projects.length && <p className="text-sm text-ink-soft">No visible projects yet.</p>}
            </div>
          </section>
        </aside>

        <main>
          <section className="rounded-[30px] border border-black/10 bg-surface-100 p-6 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink-soft">Student Portfolio</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">Selected project preview</h2>
            <p className="mt-3 text-sm leading-7 text-ink-soft">
              Click any project in the list to open its project card here.
            </p>
          </section>

          <div className="mt-6">
            {selectedProject ? (
              <ProjectCard project={selectedProject} onLike={handleLike} />
            ) : (
              <div className="rounded-[30px] border border-dashed border-black/20 bg-surface-100 p-10 text-center text-ink-soft shadow-card">
                Select a project from the list to open its card.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentProfilePage;
