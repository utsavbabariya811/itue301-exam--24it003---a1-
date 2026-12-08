
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import ParcelCard from "../components/ParcelCard";

function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  // Fetch parcels from backend
  useEffect(() => {
    let active = true;

    const fetchParcels = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await apiRequest("/parcels/my", {
          token,
        });

        if (active) {
          setParcels(
            result.parcels || result.data || []
          );
        }
      } catch (err) {
        if (!active) return;

        if (err.status === 401) {
          logout();
          navigate("/", { replace: true });
          return;
        }

        setError(
          "Unable to load your parcels. Please try again."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchParcels();

    return () => {
      active = false;
    };
  }, [token, logout, navigate]);

  // Cancel parcel through PATCH API
  const handleCancel = async (trackingId) => {
    const parcel = parcels.find(
      (item) => item.trackingId === trackingId
    );

    if (!parcel) return;

    try {
      const result = await apiRequest(
        `/parcels/${parcel._id}/cancel`,
        {
          method: "PATCH",
          token,
        }
      );

      const updatedParcel =
        result.parcel || result.data;

      if (!updatedParcel) {
        throw new Error("Updated parcel was not returned.");
      }

      // Update existing parcel without another GET request
      setParcels((previousParcels) =>
        previousParcels.map((item) =>
          item._id === parcel._id
            ? { ...item, ...updatedParcel }
            : item
        )
      );
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate("/", { replace: true });
      } else {
        alert(err.message || "Unable to cancel parcel.");
      }
    }
  };

  // Client-side filtering
  const filteredParcels =
    filter === "All"
      ? parcels
      : parcels.filter(
          (parcel) => parcel.status === filter
        );

  if (loading) {
    return (
      <div className="page-container">
        <h2>Loading your parcels...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <p role="alert">{error}</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>My Parcels</h1>

      <div className="filter-container">
        <label htmlFor="statusFilter">
          Filter by status:
        </label>

        <select
          id="statusFilter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="booked">booked</option>
          <option value="in-transit">in-transit</option>
          <option value="out-for-delivery">
            out-for-delivery
          </option>
          <option value="delivered">delivered</option>
          <option value="cancelled">cancelled</option>
        </select>
      </div>

      <p>
        Total parcels: {filteredParcels.length}
      </p>

      {filteredParcels.length === 0 ? (
        <p>No parcels found.</p>
      ) : (
        <div className="parcel-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyParcelsPage;
