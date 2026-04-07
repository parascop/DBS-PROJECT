import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const truncateText = (text, maxLength) => {
  if (!text || text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trimEnd()}...`;
};

const ProjectCard = ({
  project,
  onLike,
  showAdminActions = false,
  onApproval,
  showFullDescription = false,
  showDetailsLink = true
}) => {
  const { user, isAdmin } = useAuth();
  const likedByUser = project.likes?.includes(user?.id);
  const createdDate = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    : "Recently";

  return (
    <article className="overflow-hidden rounded-[28px] border border-black/10 bg-[#fffdf8] shadow-card">
      <div className="border-b border-black/10 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-[#f6f1e8] font-display text-base font-semibold text-black">
              {project.student?.fullName?.slice(0, 1) || "S"}
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Creator</p>
              <Link
                to={`/students/${project.student?._id}`}
                className="font-display text-lg font-bold text-slate-900 underline decoration-black underline-offset-2"
              >
                {project.student?.fullName || "Unknown student"}
              </Link>
              <p className="text-sm text-slate-600">
                Batch {project.student?.batchYear || "--"} • Submitted project
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{createdDate}</p>
            </div>
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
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
      </div>

      <div className="p-6">
        <h3 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          {showDetailsLink ? (
            <Link to={`/projects/${project._id}`} className="hover:underline">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-3 text-base leading-7 text-slate-700">
          {showFullDescription ? project.description : truncateText(project.description, 180)}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack?.map((tag) => (
            <span key={tag} className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-black">
              {tag}
            </span>
          ))}
          {project.categories?.map((category) => (
            <span key={category} className="rounded-full border border-black/10 bg-[#f6f1e8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-black">
              {category}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-sm text-slate-600">
          <span>{project.likes?.length || 0} appreciations</span>
          <span>{project.techStack?.length || 0} technologies used</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onLike?.(project._id)}
            disabled={!user}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              likedByUser ? "border-black bg-black text-white" : "border-black/15 bg-white text-black hover:border-black"
            } ${!user ? "cursor-not-allowed opacity-60" : ""}`}
          >
            Appreciate
          </button>
          {showDetailsLink && (
            <Link
              to={`/projects/${project._id}`}
              className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black transition hover:border-black hover:bg-black hover:text-white"
            >
              View details
            </Link>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            Open GitHub
          </a>
        </div>

        <div className="flex items-center gap-3">
          {(user?.id === project.student?._id || isAdmin) && (
            <Link
              to={`/projects/${project._id}/edit`}
              className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black transition hover:border-black hover:bg-black hover:text-white"
            >
              Edit
            </Link>
          )}

          {showAdminActions && (
            <>
              <button
                type="button"
                onClick={() => onApproval(project._id, "approved")}
                className="rounded-full border border-[#a8d8ab] bg-[#edf9ee] px-4 py-2 text-sm font-semibold text-black"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => onApproval(project._id, "rejected")}
                className="rounded-full border border-[#efc0b4] bg-[#fff1ec] px-4 py-2 text-sm font-semibold text-black"
              >
                Reject
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
