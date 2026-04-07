import Project from "../models/Project.js";
import User from "../models/User.js";
import { hydrateProjects } from "../utils/projectRelations.js";

export const searchStudents = async (req, res) => {
  try {
    const { query = "" } = req.query;

    const searchQuery = {
      role: "student"
    };

    if (query.trim()) {
      searchQuery.$or = [
        { fullName: { $regex: query.trim(), $options: "i" } },
        { email: { $regex: query.trim(), $options: "i" } },
        { batchYear: Number.isNaN(Number(query.trim())) ? undefined : Number(query.trim()) }
      ].filter(Boolean);
    }

    const students = await User.find(searchQuery)
      .select("fullName email batchYear role createdAt")
      .sort({ fullName: 1 })
      .lean();

    const studentIds = students.map((student) => student._id);
    const projectCounts = await Project.aggregate([
      {
        $match: {
          student: { $in: studentIds },
          approvalStatus: "approved"
        }
      },
      {
        $group: {
          _id: "$student",
          count: { $sum: 1 }
        }
      }
    ]);

    const countMap = new Map(projectCounts.map((item) => [item._id.toString(), item.count]));

    const results = students.map((student) => ({
      ...student,
      projectCount: countMap.get(student._id.toString()) || 0
    }));

    res.json({ students: results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentProfile = async (req, res) => {
  try {
    const student = await User.findOne({
      _id: req.params.id,
      role: "student"
    }).select("fullName email batchYear role createdAt");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const projectFilter = {
      student: student._id
    };

    if (req.user?.role !== "admin" && req.user?._id?.toString() !== student._id.toString()) {
      projectFilter.approvalStatus = "approved";
    }

    const projects = await Project.find(projectFilter)
      .populate("student", "fullName email batchYear role")
      .sort({ createdAt: -1 });
    const hydratedProjects = await hydrateProjects(projects);

    res.json({
      student,
      projects: hydratedProjects
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
