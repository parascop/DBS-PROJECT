import mongoose from "mongoose";

const projectLikeSchema = new mongoose.Schema(
  {
    likeId: {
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
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

projectLikeSchema.index({ project: 1, user: 1 }, { unique: true });

const ProjectLike = mongoose.model("ProjectLike", projectLikeSchema);

export default ProjectLike;
