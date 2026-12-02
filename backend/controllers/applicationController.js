
const Application = require("../models/Application");

// Get logged-in user's applications
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Get Applications Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};

// Create application for logged-in user
const createApplication = async (req, res) => {
  try {
    const application = await Application.create({
      company: req.body.company,
      position: req.body.position,
      email: req.body.email,
      location: req.body.location,
      status: req.body.status,
      date: req.body.date,
      recruiter: req.body.recruiter,
      followUpDate: req.body.followUpDate,
      notes: req.body.notes,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application,
    });
  } catch (error) {
    console.error("Create Application Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create application",
    });
  }
};

// Update only logged-in user's application
const updateApplication = async (req, res) => {
  try {
    const updatedApplication = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        company: req.body.company,
        position: req.body.position,
        email: req.body.email,
        location: req.body.location,
        status: req.body.status,
        date: req.body.date,
        recruiter: req.body.recruiter,
        followUpDate: req.body.followUpDate,
        notes: req.body.notes,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: updatedApplication,
    });
  } catch (error) {
    console.error("Update Application Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update application",
    });
  }
};

// Delete only logged-in user's application
const deleteApplication = async (req, res) => {
  try {
    const deletedApplication = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!deletedApplication) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete Application Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete application",
    });
  }
};

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};
