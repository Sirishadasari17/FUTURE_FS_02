const Lead = require("../models/Lead");

// =========================
// CREATE LEAD
// =========================
exports.createLead = async (req, res) => {
  try {
    console.log("CREATE BODY:", req.body); // DEBUG

    const lead = await Lead.create({
      name: req.body.name,
      email: req.body.email,
      source: req.body.source,
      status: req.body.status,
      notes: req.body.notes,
      followUpDate: req.body.followUpDate || null
    });

    res.status(201).json(lead);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =========================
// GET ALL LEADS
// =========================
exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =========================
// UPDATE LEAD
// =========================
exports.updateLead = async (req, res) => {
  try {
    console.log("UPDATE BODY:", req.body); // DEBUG

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(updatedLead);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =========================
// DELETE LEAD
// =========================
exports.deleteLead = async (req, res) => {
  try {
    const deleted = await Lead.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({ message: "Lead deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};