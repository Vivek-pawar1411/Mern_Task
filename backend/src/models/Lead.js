import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    phone: { type: String, required: true },
    status: { type: String, enum: ["valid", "invalid"], default: "invalid" },
    validationErrors: [{ type: String }],
    sourceId: { type: String, required: true },
    source: { type: mongoose.Schema.Types.ObjectId, ref: "Source" },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    origin: { type: String, enum: ["public", "dashboard"], default: "public" }
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema);
