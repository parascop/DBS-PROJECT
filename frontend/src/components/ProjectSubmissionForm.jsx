export default function ProjectSubmissionForm() {
  return (
    <form className="submission-form">
      <input placeholder="Project title" />
      <textarea rows="4" placeholder="Project description" />
      <input placeholder="GitHub link" />
      <input placeholder="Demo link" />
      <input placeholder="Tech stacks: React, FastAPI, MySQL" />
      <input placeholder="Categories: AI, Web Development" />
      <button type="button">Submit for Review</button>
    </form>
  );
}

