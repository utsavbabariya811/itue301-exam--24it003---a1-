
const express = require("express");

const router = express.Router();

const {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus
} = require("../controllers/parcelController");

const authGuard = require("../middleware/authGuard");
const validateParcel = require("../middleware/validateParcel");

// Book parcel
router.post(
  "/",
  authGuard,
  validateParcel,
  bookParcel
);

// Get logged-in customer's parcels
router.get(
  "/my",
  authGuard,
  getMyParcels
);

// Cancel parcel
router.patch(
  "/:id/cancel",
  authGuard,
  cancelParcel
);

// Update parcel status (Agent only)
router.patch(
  "/:id/status",
  authGuard,
  (req, res, next) => {
    if (req.user.role !== "agent") {
      return res.status(403).json({
        success: false,
        message: "Agent access required"
      });
    }

    next();
  },
  updateParcelStatus
);

module.exports = router;
