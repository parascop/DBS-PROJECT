import { Link } from "react-router-dom";

const StudentResultCard = ({ student }) => {
  const joinDate = student.createdAt
    ? new Date(student.createdAt).toLocaleDateString(undefined, {
        month: "short",
        year: "numeric"
      })
    : "Recently";

  return (
    <Link
      to={`/students/${student._id}`}
      className="block rounded-[28px] border border-black/10 bg-surface-100 p-5 shadow-card transition hover:-translate-y-1 hover:shadow-floating"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/10 bg-accent-yellow text-lg font-semibold text-black">
          {student.fullName?.slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">{student.fullName}</h2>
              <p className="text-sm text-ink-soft">{student.email}</p>
            </div>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-black">
              Batch {student.batchYear}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-ink-soft">
            <span>{student.projectCount} approved projects</span>
            <span>Joined {joinDate}</span>
            <span>Student profile</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default StudentResultCard;
