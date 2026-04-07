const FILTER_TECH = ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"];
const FILTER_CATEGORIES = [
  "Web Development",
  "Machine Learning",
  "Data Science",
  "Mobile App",
  "Cloud Computing"
];

const SidebarFilters = ({ filters, setFilters }) => {
  const updateField = (field, value) => {
    setFilters((current) => ({
      ...current,
      [field]: current[field] === value ? "" : value
    }));
  };

  const resetFilters = () => {
    setFilters({
      tech: "",
      category: "",
      sort: "recent"
    });
  };

  return (
    <aside className="rounded-[28px] border border-black/10 bg-surface-100 p-5 shadow-card">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-ink">Refine Feed</h3>
          <p className="text-sm leading-6 text-ink-soft">Pick one lens at a time to narrow the projects quickly.</p>
        </div>
        <button type="button" onClick={resetFilters} className="text-sm font-semibold uppercase tracking-[0.16em] text-ink underline">
          Reset
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-ink-soft">Sort By</p>
          <div className="flex flex-wrap gap-2">
            {["recent", "popular"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilters((current) => ({ ...current, sort: option }))}
                className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize transition ${
                  filters.sort === option
                    ? "border-black bg-accent-pink text-black shadow-card"
                    : "border-black/15 bg-surface text-ink hover:border-black/40 hover:bg-accent-yellow"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-ink-soft">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {FILTER_TECH.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => updateField("tech", tech)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  filters.tech === tech
                    ? "border-black bg-brand-500 text-black shadow-card"
                    : "border-black/15 bg-surface text-ink hover:border-black/40 hover:bg-accent-yellow"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-ink-soft">Category</p>
          <div className="flex flex-wrap gap-2">
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => updateField("category", category)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  filters.category === category
                    ? "border-black bg-accent-green text-black shadow-card"
                    : "border-black/15 bg-surface text-ink hover:border-black/40 hover:bg-accent-yellow"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarFilters;
