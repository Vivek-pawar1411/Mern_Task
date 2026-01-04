import mongoose from "mongoose";

const sourceSchema = new mongoose.Schema(
  {
    sourceName: { type: String, required: true },
    sourceId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    apiKey: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Source", sourceSchema);
