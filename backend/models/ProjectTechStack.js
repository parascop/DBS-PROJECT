import mongoose from "mongoose";

const projectTechStackSchema = new mongoose.Schema(
  {
    techStackId: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId(),
      unique: true,
      index: true
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

projectTechStackSchema.index({ project: 1, name: 1 }, { unique: true });

const ProjectTechStack = mongoose.model("ProjectTechStack", projectTechStackSchema);

export default ProjectTechStack;
