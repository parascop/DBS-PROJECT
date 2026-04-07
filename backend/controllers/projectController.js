import mongoose from "mongoose";
import Project from "../models/Project.js";
import ProjectCategory from "../models/ProjectCategory.js";
import ProjectLike from "../models/ProjectLike.js";
import ProjectTechStack from "../models/ProjectTechStack.js";
import {
  deleteProjectRelations,
  hydrateProjects,
  normalizeArray,
  syncProjectRelations
} from "../utils/projectRelations.js";

const applyProjectIdFilter = (query, projectIds) => {
  const normalizedIds = [...new Set(projectIds.map((projectId) => projectId.toString()))];

  if (!normalizedIds.length) {
    query._id = { $in: [] };
    return;
  }

  if (query._id?.$in) {
    const existingIds = new Set(query._id.$in.map((projectId) => projectId.toString()));
    query._id = {
      $in: normalizedIds.filter((projectId) => existingIds.has(projectId))
    };
    return;
  }

  query._id = { $in: normalizedIds };
};

export const createProject = async (req, res) => {
  try {
    const { title, description, githubUrl, techStack, categories } = req.body;

    if (!title || !description || !githubUrl) {
      return res.status(400).json({ message: "Title, description, and GitHub URL are required" });
    }

    const project = await Project.create({
      title,
      description,
      githubUrl,
      student: req.user._id
    });

    await syncProjectRelations(project._id, techStack, categories);

    const populatedProject = await project.populate("student", "fullName email batchYear role");
    const hydratedProject = await hydrateProjects(populatedProject);

    return res.status(201).json({
      message: "Project submitted for admin approval",
      project: hydratedProject
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const {
      search = "",
      tech,
      category,
      approvalStatus,
      sort = "recent",
      studentId,
      mine
    } = req.query;

    const query = {};

    if (req.user?.role !== "admin") {
      query.approvalStatus = "approved";
    }

    if (approvalStatus && req.user?.role === "admin") {
      query.approvalStatus = approvalStatus;
    }

    if (tech) {
      const techProjectIds = await ProjectTechStack.distinct("project", {
        name: { $in: normalizeArray(tech) }
      });
      applyProjectIdFilter(query, techProjectIds);
    }

    if (category) {
      const categoryProjectIds = await ProjectCategory.distinct("project", {
        name: { $in: normalizeArray(category) }
      });
      applyProjectIdFilter(query, categoryProjectIds);
    }

    if (studentId && mongoose.Types.ObjectId.isValid(studentId)) {
      query.student = studentId;
    }

    if (mine === "true" && req.user) {
      query.student = req.user._id;
    }

    if (search) {
      const searchRegex = new RegExp(search, "i");
      const relatedProjectIds = [
        ...(await ProjectTechStack.distinct("project", { name: searchRegex })),
        ...(await ProjectCategory.distinct("project", { name: searchRegex }))
      ];

      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { _id: { $in: [...new Set(relatedProjectIds.map((projectId) => projectId.toString()))] } }
      ];
    }

    const projects = await Project.find(query)
      .populate("student", "fullName email batchYear role")
      .sort({ createdAt: -1 });
    const hydratedProjects = await hydrateProjects(projects);

    if (sort === "popular") {
      hydratedProjects.sort((first, second) => {
        const likesDiff = (second.likes?.length || 0) - (first.likes?.length || 0);
        if (likesDiff !== 0) {
          return likesDiff;
        }

        return new Date(second.createdAt) - new Date(first.createdAt);
      });
    }

    return res.json({ projects: hydratedProjects });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate(
      "student",
      "fullName email batchYear role"
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const isOwner = req.user && project.student?._id?.toString() === req.user._id.toString();

    if (project.approvalStatus !== "approved" && req.user?.role !== "admin" && !isOwner) {
      return res.status(403).json({ message: "Project is not publicly available" });
    }

    const hydratedProject = await hydrateProjects(project);

    return res.json({ project: hydratedProject });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const isOwner = project.student.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed to update this project" });
    }

    const { title, description, githubUrl, techStack, categories } = req.body;

    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (githubUrl !== undefined) project.githubUrl = githubUrl;

    if (req.user.role !== "admin") {
      project.approvalStatus = "pending";
    }

    await project.save();
    await syncProjectRelations(
      project._id,
      techStack !== undefined ? techStack : undefined,
      categories !== undefined ? categories : undefined
    );
    await project.populate("student", "fullName email batchYear role");
    const hydratedProject = await hydrateProjects(project);

    return res.json({
      message: "Project updated successfully",
      project: hydratedProject
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const isOwner = project.student.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed to delete this project" });
    }

    await deleteProjectRelations(project._id);
    await project.deleteOne();

    return res.json({ message: "Project deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const toggleLikeProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const existingLike = await ProjectLike.findOne({
      project: project._id,
      user: req.user._id
    });

    if (existingLike) {
      await existingLike.deleteOne();
    } else {
      await ProjectLike.create({
        project: project._id,
        user: req.user._id
      });
    }

    const likesCount = await ProjectLike.countDocuments({ project: project._id });

    return res.json({
      message: existingLike ? "Project unliked" : "Project liked",
      likesCount,
      liked: !existingLike
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateProjectApproval = async (req, res) => {
  try {
    const { approvalStatus } = req.body;

    if (!["approved", "rejected", "pending"].includes(approvalStatus)) {
      return res.status(400).json({ message: "Invalid approval status" });
    }

    const project = await Project.findById(req.params.id).populate(
      "student",
      "fullName email batchYear role"
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    project.approvalStatus = approvalStatus;
    await project.save();
    const hydratedProject = await hydrateProjects(project);

    return res.json({
      message: `Project marked as ${approvalStatus}`,
      project: hydratedProject
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
