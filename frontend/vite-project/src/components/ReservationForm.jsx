import { useEffect, useState } from "react";
import api from "../services/api";

function ReservationForm({ reloadReservations }) {
  const [tables, setTables] = useState([]);

  const [table, setTable] = useState("");
  const [reservationDate, setReservationDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [guests, setGuests] = useState("");

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const response = await api.get("/tables");
      setTables(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleReservation = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/reservations",
        {
          table,
          reservationDate,
          timeSlot,
          guests,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Reservation Created Successfully!");

      reloadReservations();

      setTable("");
      setReservationDate("");
      setTimeSlot("");
      setGuests("");

    } catch (error) {
      alert(error.response?.data?.message || "Reservation Failed");
    }
  };

  return (

    <div className="dashboard-card reservation-card">

      <div className="section-header">

        <h3>Create Reservation</h3>

        <p>
          Fill in the details below to reserve your table.
        </p>

      </div>

      <form onSubmit={handleReservation}>

        <div className="form-group">

          <label>Table</label>

          <select
            value={table}
            onChange={(e) => setTable(e.target.value)}
            required
          >
            <option value="">Select Table</option>

            {tables.map((table) => (
              <option
                key={table._id}
                value={table._id}
              >
                Table {table.tableNumber} (Capacity {table.capacity})
              </option>
            ))}

          </select>

        </div>

        <div className="form-group">

          <label>Date</label>

          <input
            type="date"
            value={reservationDate}
            onChange={(e) =>
              setReservationDate(e.target.value)
            }
            required
          />

        </div>

        <div className="form-group">

          <label>Time Slot</label>

          <select
            value={timeSlot}
            onChange={(e) =>
              setTimeSlot(e.target.value)
            }
            required
          >
            <option value="">Select Time</option>

            <option>12:00 PM</option>
            <option>1:00 PM</option>
            <option>2:00 PM</option>
            <option>7:00 PM</option>
            <option>8:00 PM</option>
            <option>9:00 PM</option>

          </select>

        </div>

        <div className="form-group">

          <label>Guests</label>

          <input
            type="number"
            value={guests}
            onChange={(e) =>
              setGuests(e.target.value)
            }
            placeholder="Enter number of guests"
            required
          />

        </div>

        <button
          type="submit"
          className="primary-btn"
        >
          Reserve Table
        </button>

      </form>

    </div>

  );
}

export default ReservationForm;