import mongoose from "mongoose";
import Project from "../models/Project.js";

const normalizeArray = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => item.trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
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
      techStack: normalizeArray(techStack),
      categories: normalizeArray(categories),
      student: req.user._id
    });

    const populatedProject = await project.populate("student", "fullName email batchYear role");

    return res.status(201).json({
      message: "Project submitted for admin approval",
      project: populatedProject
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
      query.techStack = { $in: tech.split(",").map((item) => item.trim()) };
    }

    if (category) {
      query.categories = { $in: category.split(",").map((item) => item.trim()) };
    }

    if (studentId && mongoose.Types.ObjectId.isValid(studentId)) {
      query.student = studentId;
    }

    if (mine === "true" && req.user) {
      query.student = req.user._id;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { techStack: { $regex: search, $options: "i" } },
        { categories: { $regex: search, $options: "i" } }
      ];
    }

    const projects = await Project.find(query)
      .populate("student", "fullName email batchYear role")
      .sort({ createdAt: -1 });

    if (sort === "popular") {
      projects.sort((first, second) => {
        const likesDiff = (second.likes?.length || 0) - (first.likes?.length || 0);
        if (likesDiff !== 0) {
          return likesDiff;
        }

        return new Date(second.createdAt) - new Date(first.createdAt);
      });
    }

    return res.json({ projects });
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

    return res.json({ project });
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
    if (techStack !== undefined) project.techStack = normalizeArray(techStack);
    if (categories !== undefined) project.categories = normalizeArray(categories);

    if (req.user.role !== "admin") {
      project.approvalStatus = "pending";
    }

    await project.save();
    await project.populate("student", "fullName email batchYear role");

    return res.json({
      message: "Project updated successfully",
      project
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

    const userId = req.user._id.toString();
    const hasLiked = project.likes.some((likeId) => likeId.toString() === userId);

    if (hasLiked) {
      project.likes = project.likes.filter((likeId) => likeId.toString() !== userId);
    } else {
      project.likes.push(req.user._id);
    }

    await project.save();

    return res.json({
      message: hasLiked ? "Project unliked" : "Project liked",
      likesCount: project.likes.length,
      liked: !hasLiked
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

    return res.json({
      message: `Project marked as ${approvalStatus}`,
      project
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
