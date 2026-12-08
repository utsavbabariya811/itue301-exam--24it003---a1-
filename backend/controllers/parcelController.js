
const mongoose = require("mongoose");
const crypto = require("crypto");

const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");

const parcelEvents = require("../events/parcelEvents");

// Allowed parcel status flow
const FLOW = [
  "booked",
  "in-transit",
  "out-for-delivery",
  "delivered"
];

// Generate unique tracking ID
const generateTrackingId = () => {
  return `SP${Date.now()}${crypto.randomInt(1000, 10000)}`;
};

// Calculate parcel charge on server
const calculateCharge = (weightKg, serviceType) => {
  let charge = 50 + (20 * weightKg);

  if (serviceType === "express") {
    charge *= 1.5;
  }

  return Number(charge.toFixed(2));
};

// POST /api/v1/parcels
// Book a parcel and trigger asynchronous notification
exports.bookParcel = async (req, res, next) => {
  try {
    const {
      originHubId,
      destinationCity,
      weightKg,
      serviceType = "standard"
    } = req.body;

    const hub = await Hub.findById(originHubId);

    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: "Origin hub does not exist or is not operational"
      });
    }

    const charge = calculateCharge(weightKg, serviceType);

    let trackingId;
    let exists = true;

    while (exists) {
      trackingId = generateTrackingId();
      exists = await Parcel.exists({ trackingId });
    }

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType,
      charge
    });

    // Get customer email for notification
    const customer = await Customer.findById(req.user.id).select("email");

    // Emit event without waiting for notification completion
    parcelEvents.emit("parcel-booked", {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      email: customer ? customer.email : "unknown"
    });

    return res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel
    });

  } catch (error) {
    next(error);
  }
};

// GET /api/v1/parcels/my
exports.getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id
    })
      .populate("originHubId", "name city")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: parcels.length,
      parcels
    });

  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/parcels/:id/cancel
exports.cancelParcel = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parcel ID"
      });
    }

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    if (parcel.customerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel another customer's parcel"
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Only booked parcels can be cancelled"
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    return res.status(200).json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel
    });

  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/parcels/:id/status
exports.updateParcelStatus = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parcel ID"
      });
    }

    const { status } = req.body;

    if (!FLOW.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parcel status"
      });
    }

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    const currentIndex = FLOW.indexOf(parcel.status);
    const newIndex = FLOW.indexOf(status);

    if (newIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: "Parcel status must move forward one step at a time"
      });
    }

    parcel.status = status;
    await parcel.save();

    return res.status(200).json({
      success: true,
      message: "Parcel status updated successfully",
      parcel
    });

  } catch (error) {
    next(error);
  }
};
