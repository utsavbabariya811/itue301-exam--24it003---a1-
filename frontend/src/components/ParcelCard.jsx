
import React from "react";

const statusColors = {
  booked: "#2563eb",
  "in-transit": "#f97316",
  "out-for-delivery": "#9333ea",
  delivered: "#16a34a",
  cancelled: "#6b7280",
};

const ParcelCard = ({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) => {
  return (
    <div className="parcel-card">

      <div className="parcel-header">
        <h3>{trackingId}</h3>

        <span
          className="status-badge"
          style={{ backgroundColor: statusColors[status] || "#6b7280" }}
        >
          {status}
        </span>
      </div>

      <p><strong>Destination:</strong> {destinationCity}</p>
      <p><strong>Weight:</strong> {weightKg} kg</p>
      <p><strong>Service:</strong> {serviceType}</p>
      <p><strong>Charge:</strong> ₹{charge}</p>

      {serviceType === "express" && (
        <span className="express-tag">EXPRESS</span>
      )}

      {status === "booked" && (
        <button
          className="cancel-btn"
          onClick={() => onCancel(trackingId)}
        >
          Cancel
        </button>
      )}

    </div>
  );
};

export default ParcelCard;
