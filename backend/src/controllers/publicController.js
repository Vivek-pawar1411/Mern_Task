import ApiKey from "../models/ApiKey.js";
import Lead from "../models/Lead.js";
import Source from "../models/Source.js";
import { isValidEmail, isValidPhone } from "../utils/validators.js";

export const validateLeadPublic = async (req, res) => {
  try {
    const apiKeyHeader = req.headers["x-api-key"];
    const { sourceId, email, phone } = req.body;

    if (!apiKeyHeader) return res.status(401).json({ message: "x-api-key header required" });
    if (!sourceId || !email || !phone)
      return res.status(400).json({ message: "sourceId, email, phone required" });

    const apiKey = await ApiKey.findOne({ key: apiKeyHeader, active: true }).populate("source");
    if (!apiKey) return res.status(401).json({ message: "Invalid API key" });

    const source = await Source.findOne({ _id: apiKey.source, sourceId });
    if (!source) return res.status(400).json({ message: "Invalid sourceId for this API key" });

    const errors = [];
    if (!isValidEmail(email)) errors.push("Invalid email");
    if (!isValidPhone(phone)) errors.push("Invalid phone");

    const status = errors.length ? "invalid" : "valid";

    const lead = await Lead.create({
      email,
      phone,
      status,
      validationErrors: errors,
      sourceId,
      source: source._id,
      user: source.user,
      origin: "public"
    });

    res.json({ status, errors, leadId: lead._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Validation failed" });
  }
};
