import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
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
      await login(formData);
      navigate(location.state?.from || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-surface px-4 py-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div className="px-2">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-accent-pink text-xl font-bold text-black shadow-card">
              S
            </div>
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-ink">ShowcaseHub</h1>
              <p className="text-sm uppercase tracking-[0.18em] text-ink-soft">Student achievement network</p>
            </div>
          </div>
          <h2 className="max-w-xl font-display text-5xl font-bold leading-tight tracking-tight text-ink">
            Find inspiring student work, share your own, and build a stronger profile.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-ink-soft">
            A cleaner, more professional portal for projects, peer discovery, and recognition across your academic
            community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[30px] border border-black/10 bg-surface-100 p-8 shadow-panel md:p-10">
          <h2 className="font-display text-3xl font-bold text-ink">Sign in</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Access your student account to publish projects, manage your profile, and engage with the feed.
          </p>

          {error && <div className="mt-6 rounded-2xl border border-[#efc0b4] bg-[#fff1ec] px-4 py-3 text-sm text-black">{error}</div>}

          <div className="mt-6 space-y-4">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email address"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black/30 focus:bg-[#fff8de]"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Password"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black/30 focus:bg-[#fff8de]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-full border border-black bg-accent-green px-5 py-3 font-semibold text-black transition hover:bg-brand-500 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Log In"}
          </button>

          <p className="mt-6 text-center text-sm text-ink-soft">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-ink underline decoration-black">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
