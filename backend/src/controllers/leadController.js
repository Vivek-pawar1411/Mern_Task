import Lead from "../models/Lead.js";
import Source from "../models/Source.js";

export const listLeads = async (req, res) => {
  try {
    const { sourceId } = req.query;

    const filter = { user: req.user.id };
    if (sourceId) filter.sourceId = sourceId;

    const leads = await Lead.find(filter).sort({ createdAt: -1 });
    res.json({ leads });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch leads" });
  }
};

export const createLeadFromDashboard = async (req, res) => {
  try {
    const { email, phone, sourceId } = req.body;
    if (!email || !phone || !sourceId)
      return res.status(400).json({ message: "email, phone, sourceId required" });

    const source = await Source.findOne({ sourceId, user: req.user.id });
    if (!source) return res.status(404).json({ message: "Source not found" });

    const lead = await Lead.create({
      email,
      phone,
      status: "valid",
      sourceId,
      source: source._id,
      user: req.user.id,
      origin: "dashboard"
    });

    res.status(201).json({ lead });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not create lead" });
  }
};
