import BulkInquiry from "../models/Bulkinquiry.js";

// ===================================
// Create Bulk Inquiry
// ===================================

export const createInquiry = async (req, res) => {

  try {

    const { name, email, shoeType, quantity } = req.body;

    if (!name || !email || !shoeType || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields (name, email, shoeType, quantity)",
      });
    }

    const inquiry = await BulkInquiry.create(req.body);

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ===================================
// Get All Bulk Inquiries (Admin)
// ===================================

export const getAllInquiry = async (req, res) => {

  try {

    const inquiries = await BulkInquiry.find().sort("-createdAt");

    res.json({
      success: true,
      total: inquiries.length,
      inquiries,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};
