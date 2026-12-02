import express from "express";
import helpingDesk from "../models/helpdesk.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.use(express.json());

router.get("/question", async (req, res) => {
  try {
    const skelbs = await helpingDesk.find(req.body);
    res.json(skelbs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/createQuestion", authenticateToken, async (req, res) => {
  try {
    const skelb = await helpingDesk.create(req.body);
    res.status(201).json({
      message: "Klausimas succesfully created",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/updateQuestion/:id", authenticateToken, async (req, res) => {
  try {
    const skelb = await helpingDesk.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(skelb);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/deleteQuestion/:id", authenticateToken, async (req, res) => {
  try {
    await helpingDesk.findByIdAndDelete(req.params.id);
    res.json({ message: "Klausimas istrintas" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
