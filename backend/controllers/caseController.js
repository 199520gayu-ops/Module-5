import Case from "../models/Case.js";

/* ✅ CREATE CASE */
export const createCase = async (req, res) => {
  try {
    const { customerId, assignedTo, priority } = req.body;

    if (!customerId || !assignedTo || !priority) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const newCase = await Case.create({
      customerId,
      assignedTo,
      priority
    });

    res.status(201).json({ success: true, data: newCase });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ✅ GET ALL CASES */
export const getCases = async (req, res) => {
  try {
    const cases = await Case.find().populate("customerId");
    res.json({ success: true, data: cases });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ✅ GET CASE BY ID */
export const getCaseById = async (req, res) => {
  try {
    const singleCase = await Case.findById(req.params.id);

    if (!singleCase) {
      return res.status(404).json({ success: false, message: "Case not found" });
    }

    res.json({ success: true, data: singleCase });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ✅ UPDATE CASE (PUT) */
export const updateCase = async (req, res) => {
  try {
    const updatedCase = await Case.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedCase) {
      return res.status(404).json({ success: false, message: "Case not found" });
    }

    res.json({ success: true, data: updatedCase });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ✅ PATCH CASE STATUS */
export const patchCase = async (req, res) => {
  try {
    const { status } = req.body;

    const updatedCase = await Case.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedCase) {
      return res.status(404).json({ success: false, message: "Case not found" });
    }

    res.json({ success: true, data: updatedCase });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ✅ DELETE CASE */
export const deleteCase = async (req, res) => {
  try {
    const deletedCase = await Case.findByIdAndDelete(req.params.id);

    if (!deletedCase) {
      return res.status(404).json({ success: false, message: "Case not found" });
    }

    res.json({ success: true, message: "Case deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

