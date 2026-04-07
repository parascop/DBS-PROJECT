import ProjectCategory from "../models/ProjectCategory.js";
import ProjectLike from "../models/ProjectLike.js";
import ProjectTechStack from "../models/ProjectTechStack.js";

export const normalizeArray = (value) => {
  const values = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  return [...new Set(values.map((item) => item.trim()).filter(Boolean))];
};

const buildProjectMap = (projectIds) =>
  new Map(projectIds.map((projectId) => [projectId.toString(), []]));

export const syncProjectRelations = async (projectId, techStack, categories) => {
  const tasks = [];

  if (techStack !== undefined) {
    const normalizedTechStack = normalizeArray(techStack);

    tasks.push(
      ProjectTechStack.deleteMany({ project: projectId }).then(() =>
        normalizedTechStack.length
          ? ProjectTechStack.insertMany(
              normalizedTechStack.map((name) => ({
                project: projectId,
                name
              }))
            )
          : Promise.resolve()
      )
    );
  }

  if (categories !== undefined) {
    const normalizedCategories = normalizeArray(categories);

    tasks.push(
      ProjectCategory.deleteMany({ project: projectId }).then(() =>
        normalizedCategories.length
          ? ProjectCategory.insertMany(
              normalizedCategories.map((name) => ({
                project: projectId,
                name
              }))
            )
          : Promise.resolve()
      )
    );
  }

  if (tasks.length) {
    await Promise.all(tasks);
  }
};

export const deleteProjectRelations = async (projectId) => {
  await Promise.all([
    ProjectTechStack.deleteMany({ project: projectId }),
    ProjectCategory.deleteMany({ project: projectId }),
    ProjectLike.deleteMany({ project: projectId })
  ]);
};

export const hydrateProjects = async (projects) => {
  const projectList = Array.isArray(projects) ? projects : [projects];

  if (!projectList.length) {
    return Array.isArray(projects) ? [] : null;
  }

  const projectIds = projectList.map((project) => project._id);
  const [techDocs, categoryDocs, likeDocs] = await Promise.all([
    ProjectTechStack.find({ project: { $in: projectIds } }).sort({ name: 1 }).lean(),
    ProjectCategory.find({ project: { $in: projectIds } }).sort({ name: 1 }).lean(),
    ProjectLike.find({ project: { $in: projectIds } }).lean()
  ]);

  const techMap = buildProjectMap(projectIds);
  const categoryMap = buildProjectMap(projectIds);
  const likeMap = buildProjectMap(projectIds);

  for (const item of techDocs) {
    techMap.get(item.project.toString())?.push(item.name);
  }

  for (const item of categoryDocs) {
    categoryMap.get(item.project.toString())?.push(item.name);
  }

  for (const item of likeDocs) {
    likeMap.get(item.project.toString())?.push(item.user.toString());
  }

  const hydrated = projectList.map((project) => {
    const plainProject = typeof project.toObject === "function" ? project.toObject() : { ...project };
    const projectId = plainProject._id.toString();

    return {
      ...plainProject,
      techStack: techMap.get(projectId) || [],
      categories: categoryMap.get(projectId) || [],
      likes: likeMap.get(projectId) || []
    };
  });

  return Array.isArray(projects) ? hydrated : hydrated[0];
};
