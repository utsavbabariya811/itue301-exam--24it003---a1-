
import React, { useState } from "react";

const BookParcelPage = () => {
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  // Derived value: calculated during render
  const weight = Number(weightKg);

  const estimate =
    weight > 0
      ? Math.round(
          (50 + 20 * weight) *
          (serviceType === "express" ? 1.5 : 1)
        )
      : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!originHub || !destinationCity || weight < 0.1 || weight > 30) {
      alert("Please enter valid parcel details (weight: 0.1–30 kg)");
      return;
    }

    // Temporary Task 1 demonstration.
    // Actual POST API integration comes in Task 2.
    alert(
      `Parcel details ready!\nEstimated Charge: ₹${estimate}`
    );
  };

  return (
    <div className="form-container">
      <h1>Book Your Parcel</h1>

      <form onSubmit={handleSubmit}>
        <label>Origin Hub</label>
        <input
          type="text"
          placeholder="Enter origin hub"
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          required
        />

        <label>Destination City</label>
        <input
          type="text"
          placeholder="Enter destination city"
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          min="0.1"
          max="30"
          step="0.1"
          placeholder="Enter parcel weight"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          required
        />

        <label>Service Type</label>
        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <div className="estimate">
          Estimated charge: ₹{estimate}
        </div>

        <button type="submit">Book Parcel</button>
      </form>
    </div>
  );
};

export default BookParcelPage;
