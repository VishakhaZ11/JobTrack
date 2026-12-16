import mongoose from "mongoose";
import Application from "../models/Application.js";

// Helper to validate MongoDB ObjectId
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// 1. Get all applications
export const getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications. Please try again later."
    });
  }
};

// 2. Add a new application
export const createApplication = async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    console.error("Error creating application:", error);

    // Mongoose validation errors (e.g., missing required fields)
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", ")
      });
    }

    // Duplicate key error (if unique fields are added later)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "An application with this data already exists."
      });
    }

    // Generic server error
    res.status(500).json({
      success: false,
      message: "Failed to create application. Please try again later."
    });
  }
};

// 3. Update an application
export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID format."
      });
    }

    const application = await Application.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    console.error("Error updating application:", error);

    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", ")
      });
    }

    // CastError – occurs when the ID format is wrong but passed the manual check
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID format."
      });
    }

    // Generic server error
    res.status(500).json({
      success: false,
      message: "Failed to update application. Please try again later."
    });
  }
};

// 4. Delete an application
export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID format."
      });
    }

    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting application:", error);

    // CastError – occurs when the ID format is wrong but passed the manual check
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID format."
      });
    }

    // Generic server error
    res.status(500).json({
      success: false,
      message: "Failed to delete application. Please try again later."
    });
  }
};