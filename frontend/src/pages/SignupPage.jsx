import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    batchYear: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signup({ ...formData, batchYear: Number(formData.batchYear) });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-surface px-4 py-12">
      <div className="w-full max-w-3xl border border-black bg-surface-100 p-10 shadow-card">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink-soft">Student Network</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">Create your student profile</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Join the portal as a student, publish work, and build a stronger academic presence.
          </p>
        </div>

        {error && <div className="mt-6 border border-black bg-[#ffe0d8] px-4 py-3 text-sm text-black">{error}</div>}

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            placeholder="Full name"
            className="border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Email address"
            className="border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
            placeholder="Password"
            className="border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          />
          <input
            type="number"
            name="batchYear"
            value={formData.batchYear}
            onChange={handleChange}
            required
            placeholder="Batch year"
            className="border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          />

          <div className="md:col-span-2 border border-black bg-accent-yellow px-4 py-3 text-sm text-black">
            Public signup is student-only. Admin accounts should be created manually by the portal owner.
          </div>

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 w-full border border-black bg-accent-pink px-5 py-3 font-semibold text-black transition hover:bg-brand-500 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-soft">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-ink underline decoration-black">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
