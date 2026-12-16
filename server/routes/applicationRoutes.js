
import express from "express";

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
} from "../controllers/applicationController.js";

const router = express.Router();

// Get all applications and create a new application
router.route("/")
  .get(getApplications)
  .post(createApplication);

// Update and delete an application by ID
router.route("/:id")
  .put(updateApplication)
  .delete(deleteApplication);

export default router;
