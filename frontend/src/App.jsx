import { useEffect, useState } from "react";

import { fetchAnalytics, fetchProjects } from "./services/api";
import DashboardHero from "./components/DashboardHero";
import FilterBar from "./components/FilterBar";
import MetricCard from "./components/MetricCard";
import ProjectCard from "./components/ProjectCard";
import ProjectSubmissionForm from "./components/ProjectSubmissionForm";

const sampleProfile = {
  full_name: "Priya Sharma",
  batch: "2024",
  bio: "Building full-stack products, automation tools, and research prototypes for the department showcase.",
  github_url: "https://github.com/priyasharma",
  linkedin_url: "https://linkedin.com/in/priyasharma",
};

const defaultAnalytics = {
  total_students: 128,
  total_projects: 64,
  approved_projects: 39,
  total_likes: 214,
  batch_activity: [
    { batch: "2024", project_count: 22 },
    { batch: "2025", project_count: 18 },
    { batch: "2023", project_count: 13 },
  ],
  tech_trends: [
    { name: "Python", usage_count: 19 },
    { name: "React", usage_count: 17 },
    { name: "FastAPI", usage_count: 11 },
  ],
};

const defaultProjects = [
  {
    id: 1,
    title: "Smart Lab Resource Tracker",
    description: "Tracks lab equipment usage and predicts maintenance windows using historical patterns.",
    github_url: "https://github.com/example/lab-tracker",
    demo_url: "https://example.com/lab-tracker",
    visibility_status: "approved",
    owner: { full_name: "Aman Verma", batch: "2024" },
    tech_stacks: [{ name: "React" }, { name: "FastAPI" }, { name: "MySQL" }],
    categories: [{ name: "Web Development" }, { name: "Analytics" }],
    likes_count: 3,
  },
  {
    id: 2,
    title: "Department Hackathon Archive",
    description: "Indexes hackathon teams, judges, and projects into one searchable archive for future batches.",
    github_url: "https://github.com/example/archive",
    demo_url: null,
    visibility_status: "pending",
    owner: { full_name: "Neha Iyer", batch: "2025" },
    tech_stacks: [{ name: "Python" }, { name: "SQLAlchemy" }],
    categories: [{ name: "AI" }, { name: "Automation" }],
    likes_count: 1,
  },
];

export default function App() {
  const [projects, setProjects] = useState(defaultProjects);
  const [analytics, setAnalytics] = useState(defaultAnalytics);
  const [filters, setFilters] = useState({ batch: "", tech: "", category: "" });

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const [projectData, analyticsData] = await Promise.all([
          fetchProjects(filters),
          fetchAnalytics(),
        ]);
        if (!ignore) {
          setProjects(projectData.length ? projectData : defaultProjects);
          setAnalytics(analyticsData ?? defaultAnalytics);
        }
      } catch {
        if (!ignore) {
          setProjects(defaultProjects);
          setAnalytics(defaultAnalytics);
        }
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, [filters]);

  return (
    <div className="app-shell">
      <DashboardHero />

      <section className="metrics-grid">
        <MetricCard label="Students" value={analytics.total_students} accent="sunrise" />
        <MetricCard label="Projects" value={analytics.total_projects} accent="sky" />
        <MetricCard label="Approved" value={analytics.approved_projects} accent="forest" />
        <MetricCard label="Peer Likes" value={analytics.total_likes} accent="ember" />
      </section>

      <main className="content-grid">
        <section className="panel panel-wide">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Discovery Module</p>
              <h2>Search the archive</h2>
            </div>
          </div>
          <FilterBar filters={filters} onChange={setFilters} />
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Student Module</p>
          <h2>Live profile snapshot</h2>
          <div className="profile-card">
            <h3>{sampleProfile.full_name}</h3>
            <p className="muted">Batch {sampleProfile.batch}</p>
            <p>{sampleProfile.bio}</p>
            <div className="link-row">
              <a href={sampleProfile.github_url}>GitHub</a>
              <a href={sampleProfile.linkedin_url}>LinkedIn</a>
            </div>
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Analytics Module</p>
          <h2>Trending technologies</h2>
          <div className="trend-list">
            {analytics.tech_trends.map((trend) => (
              <div className="trend-row" key={trend.name}>
                <span>{trend.name}</span>
                <strong>{trend.usage_count}</strong>
              </div>
            ))}
          </div>
          <h3>Active batches</h3>
          <div className="trend-list">
            {analytics.batch_activity.map((item) => (
              <div className="trend-row" key={item.batch}>
                <span>Batch {item.batch}</span>
                <strong>{item.project_count}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="panel panel-wide">
          <p className="eyebrow">Student Submission</p>
          <h2>Submit a project for verification</h2>
          <ProjectSubmissionForm />
        </section>

        <section className="panel panel-wide">
          <p className="eyebrow">Admin Module</p>
          <h2>Verification workflow</h2>
          <div className="admin-board">
            {projects.map((project) => (
              <div className="admin-row" key={`admin-${project.id}`}>
                <div>
                  <strong>{project.title}</strong>
                  <p className="muted">
                    {project.owner.full_name} • Batch {project.owner.batch}
                  </p>
                </div>
                <div className={`status-pill status-${project.visibility_status}`}>
                  {project.visibility_status}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
