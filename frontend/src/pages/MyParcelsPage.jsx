
import React, { useState } from "react";
import ParcelCard from "../components/ParcelCard";

const initialParcels = [
  {
    trackingId: "SP10001",
    destinationCity: "Ahmedabad",
    weightKg: 2,
    serviceType: "express",
    status: "booked",
    charge: 135,
  },
  {
    trackingId: "SP10002",
    destinationCity: "Surat",
    weightKg: 5,
    serviceType: "standard",
    status: "in-transit",
    charge: 150,
  },
  {
    trackingId: "SP10003",
    destinationCity: "Vadodara",
    weightKg: 3,
    serviceType: "express",
    status: "delivered",
    charge: 165,
  },
  {
    trackingId: "SP10004",
    destinationCity: "Rajkot",
    weightKg: 1,
    serviceType: "standard",
    status: "cancelled",
    charge: 70,
  },
];

const MyParcelsPage = () => {
  const [parcels, setParcels] = useState(initialParcels);
  const [filter, setFilter] = useState("all");

  const handleCancel = (trackingId) => {
    setParcels((previous) =>
      previous.map((parcel) =>
        parcel.trackingId === trackingId
          ? { ...parcel, status: "cancelled" }
          : parcel
      )
    );
  };

  const filteredParcels =
    filter === "all"
      ? parcels
      : parcels.filter((parcel) => parcel.status === filter);

  return (
    <div className="page-container">
      <h1>My Parcels</h1>

      <div className="filter-container">
        <label>Filter by Status: </label>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="booked">Booked</option>
          <option value="in-transit">In Transit</option>
          <option value="out-for-delivery">Out for Delivery</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="parcel-grid">
        {filteredParcels.length > 0 ? (
          filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel.trackingId}
              {...parcel}
              onCancel={handleCancel}
            />
          ))
        ) : (
          <p>No parcels found.</p>
        )}
      </div>
    </div>
  );
};

export default MyParcelsPage;
