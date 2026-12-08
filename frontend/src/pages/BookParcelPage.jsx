
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  // API states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [trackingId, setTrackingId] = useState("");

  // Derived estimated charge
  // Standard: ₹80 + ₹20/kg
  // Express: ₹150 + ₹20/kg
  const weight = Number(weightKg) || 0;
  const baseCharge = serviceType === "express" ? 150 : 80;
  const estimatedCharge =
    weight > 0 ? baseCharge + weight * 20 : 0;

  // Submit parcel booking
  const handleBooking = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setTrackingId("");

    try {
      const result = await apiRequest("/parcels", {
        method: "POST",
        token,
        body: {
          originHub,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        },
      });

      const parcel = result.parcel || result.data || result;

      if (!parcel.trackingId) {
        throw new Error("Tracking ID was not returned by the server.");
      }

      setTrackingId(parcel.trackingId);

      // Reset form after successful booking
      setOriginHub("");
      setDestinationCity("");
      setWeightKg("");
      setServiceType("standard");

    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate("/", { replace: true });
      } else {
        setError(
          err.message || "Unable to book parcel. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="booking-container">
        <h1>Book a Parcel</h1>
        <p>Enter your shipment details below.</p>

        <form onSubmit={handleBooking}>
          {/* Origin Hub */}
          <div className="form-group">
            <label htmlFor="originHub">Origin Hub</label>
            <input
              id="originHub"
              type="text"
              placeholder="Enter origin hub"
              value={originHub}
              onChange={(e) => setOriginHub(e.target.value)}
              required
            />
          </div>

          {/* Destination City */}
          <div className="form-group">
            <label htmlFor="destinationCity">
              Destination City
            </label>
            <input
              id="destinationCity"
              type="text"
              placeholder="Enter destination city"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              required
            />
          </div>

          {/* Parcel Weight */}
          <div className="form-group">
            <label htmlFor="weightKg">Weight (kg)</label>
            <input
              id="weightKg"
              type="number"
              placeholder="Enter parcel weight"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              min="0.1"
              step="0.1"
              required
            />
          </div>

          {/* Service Type */}
          <div className="form-group">
            <label htmlFor="serviceType">Service Type</label>
            <select
              id="serviceType"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              required
            >
              <option value="standard">Standard</option>
              <option value="express">Express</option>
            </select>
          </div>

          {/* Estimated Charge */}
          <div className="estimated-charge">
            <h3>
              Estimated charge: ₹{estimatedCharge.toFixed(2)}
            </h3>

            <small>
              {serviceType === "express"
                ? "Express: ₹150 base + ₹20/kg"
                : "Standard: ₹80 base + ₹20/kg"}
            </small>
          </div>

          {/* API Error */}
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          {/* Submit */}
          <button type="submit" disabled={loading || !token}>
            {loading ? "Booking Parcel..." : "Book Parcel"}
          </button>
        </form>

        {/* Successful Booking */}
        {trackingId && (
          <div className="booking-success">
            <h3>Parcel Booked Successfully!</h3>
            <p>Your Tracking ID:</p>
            <strong>{trackingId}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookParcelPage;
