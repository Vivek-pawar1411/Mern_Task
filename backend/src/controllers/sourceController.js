import { v4 as uuidv4 } from "uuid";
import Source from "../models/Source.js";
import ApiKey from "../models/ApiKey.js";

export const createSource = async (req, res) => {
  try {
    const { sourceName } = req.body;
    if (!sourceName) return res.status(400).json({ message: "sourceName is required" });

    const sourceId = `SRC-${uuidv4()}`;
    const apiKey = `api_${uuidv4()}`;

    const source = await Source.create({
      sourceName,
      sourceId,
      user: req.user.id,
      apiKey
    });

    await ApiKey.create({
      key: apiKey,
      user: req.user.id,
      source: source._id
    });

    res.status(201).json({ source });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not create source" });
  }
};

export const listSources = async (req, res) => {
  try {
    const sources = await Source.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ sources });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch sources" });
  }
};
