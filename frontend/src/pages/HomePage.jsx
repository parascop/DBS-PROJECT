import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import SidebarFilters from "../components/SidebarFilters";
import api from "../services/api";

const HomePage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    tech: "",
    category: "",
    sort: "recent"
  });

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await api.get("/projects", {
        params: {
          tech: filters.tech,
          category: filters.category,
          sort: filters.sort
        }
      });
      setProjects(response.data.projects);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [filters.tech, filters.category, filters.sort]);

  const handleLike = async (projectId) => {
    try {
      await api.patch(`/projects/${projectId}/like`);
      fetchProjects();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-transparent">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 xl:grid-cols-[260px_minmax(0,1fr)] xl:px-8">
        <div className="xl:sticky xl:top-24 xl:self-start">
          <SidebarFilters filters={filters} setFilters={setFilters} />
        </div>

        <div className="space-y-5">
          <section className="overflow-hidden rounded-[28px] border border-black/10 bg-[#fffdf8] shadow-panel">
            <div className="border-b border-black/10 bg-[#fff0be] px-6 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-700">Project Feed</p>
            </div>
            <div className="p-6">
              <h1 className="font-display text-4xl font-bold tracking-tight text-black sm:text-5xl">
                Discover standout student work faster.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700">
                Use the filters on the left, open full project pages for details, and move through the feed without
                wading through walls of text.
              </p>
            </div>
          </section>

          {loading ? (
            <div className="rounded-[28px] border border-dashed border-black/20 bg-white p-10 text-center text-slate-600 shadow-card">
              Loading projects...
            </div>
          ) : projects.length ? (
            <div className="space-y-5">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} onLike={handleLike} />
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-black/20 bg-white p-10 text-center text-slate-600 shadow-card">
              No projects match the current search or filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
