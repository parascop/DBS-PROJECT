import { useEffect, useState } from "react";

const initialState = {
  title: "",
  description: "",
  githubUrl: "",
  techStack: "",
  categories: ""
};

const ProjectForm = ({ onSubmit, loading, submitLabel, initialValues }) => {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (!initialValues) {
      return;
    }

    setFormData({
      title: initialValues.title || "",
      description: initialValues.description || "",
      githubUrl: initialValues.githubUrl || "",
      techStack: initialValues.techStack?.join(", ") || "",
      categories: initialValues.categories?.join(", ") || ""
    });
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 border border-black bg-surface-100 p-8 shadow-card">
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
          Project title
        </label>
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          placeholder="AI Resume Screener"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="5"
          className="w-full border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          placeholder="Share what the project solves and how it works."
        />
      </div>

      <div>
        <label htmlFor="githubUrl" className="mb-2 block text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
          GitHub URL
        </label>
        <input
          id="githubUrl"
          name="githubUrl"
          type="url"
          value={formData.githubUrl}
          onChange={handleChange}
          required
          className="w-full border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
          placeholder="https://github.com/username/project"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="techStack" className="mb-2 block text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Tech stack
          </label>
          <input
            id="techStack"
            name="techStack"
            value={formData.techStack}
            onChange={handleChange}
            className="w-full border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
            placeholder="React, Node.js, MongoDB"
          />
        </div>
        <div>
          <label htmlFor="categories" className="mb-2 block text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Categories
          </label>
          <input
            id="categories"
            name="categories"
            value={formData.categories}
            onChange={handleChange}
            className="w-full border border-black bg-white px-4 py-3 outline-none transition focus:bg-accent-yellow"
            placeholder="Web App, AI/ML"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full border border-black bg-accent-pink px-5 py-3 font-semibold text-black transition hover:bg-brand-500 disabled:opacity-60"
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default ProjectForm;
