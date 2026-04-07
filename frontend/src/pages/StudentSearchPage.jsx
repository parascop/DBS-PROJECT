import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import StudentResultCard from "../components/StudentResultCard";
import api from "../services/api";

const StudentSearchPage = () => {
  const [searchParams] = useSearchParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const query = searchParams.get("query") || "";

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      try {
        const response = await api.get("/students", {
          params: {
            query
          }
        });
        setStudents(response.data.students);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [query]);

  return (
    <div className="bg-transparent">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-[30px] border border-black/10 bg-surface-100 p-6 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink-soft">People Search</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">Student profiles</h1>
          <p className="mt-3 text-sm leading-7 text-ink-soft">
            Search by student name, email, or batch year and open a profile to see projects and details.
          </p>
          <div className="mt-5 rounded-2xl border border-black/10 bg-accent-yellow px-4 py-3 text-sm text-black">
            Showing results for <span className="font-semibold">{query || "all students"}</span>
          </div>
        </section>

        <div className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-[30px] border border-dashed border-black/20 bg-surface-100 p-10 text-center text-ink-soft shadow-card">
              Searching student profiles...
            </div>
          ) : students.length ? (
            students.map((student) => <StudentResultCard key={student._id} student={student} />)
          ) : (
            <div className="rounded-[30px] border border-dashed border-black/20 bg-surface-100 p-10 text-center text-ink-soft shadow-card">
              No student profiles matched that search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentSearchPage;
