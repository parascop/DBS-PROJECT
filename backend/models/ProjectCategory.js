import mongoose from "mongoose";

const projectCategorySchema = new mongoose.Schema(
  {
    categoryId: {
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

projectCategorySchema.index({ project: 1, name: 1 }, { unique: true });

const ProjectCategory = mongoose.model("ProjectCategory", projectCategorySchema);

export default ProjectCategory;
