import { useEffect, useState } from "react";
import api from "../services/api";

function AdminReservationTable() {

  const [reservations, setReservations] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await api.get(
        "/reservations",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReservations(response.data);

    } catch (error) {
      console.log(error);
    }

  };

  const filterReservations = async () => {

    if (!selectedDate) {
      fetchReservations();
      return;
    }

    try {

      const token = localStorage.getItem("token");

      const response = await api.get(
        `/reservations/date/${selectedDate}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReservations(response.data);

    } catch (error) {
      console.log(error);
    }

  };

  const updateReservation = async (reservation) => {

    const newTime = prompt(
      "Enter New Time Slot",
      reservation.timeSlot
    );

    if (!newTime) return;

    try {

      const token = localStorage.getItem("token");

      await api.put(
        `/reservations/update/${reservation._id}`,
        {
          reservationDate: reservation.reservationDate,
          timeSlot: newTime,
          guests: reservation.guests,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Reservation Updated Successfully");

      filterReservations();

    } catch (error) {

      alert(error.response?.data?.message);

    }

  };

  return (

    <div className="dashboard-card">

      <div className="section-header">

        <h3>All Reservations</h3>

        <p>
          Search and manage customer reservations.
        </p>

      </div>

      <div className="search-bar">

        <input
          type="date"
          value={selectedDate}
          onChange={(e) =>
            setSelectedDate(e.target.value)
          }
        />

        <button
           className="search-btn"
           onClick={filterReservations}
        >
            Search
        </button>

      </div>

      <div className="table-container">

        <table>

          <thead>

            <tr>

              <th>Customer</th>
              <th>Table</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Status</th>
              <th>Update</th>

            </tr>

          </thead>

          <tbody>

            {reservations.length === 0 ? (

              <tr>

                <td
                  colSpan="7"
                  className="empty-message"
                >
                  No reservations found for this date.
                </td>

              </tr>

            ) : (

              reservations.map((reservation) => (

                <tr key={reservation._id}>

                  <td>{reservation.customer?.name || "Unknown Customer"}</td>

                  <td>
                    Table {reservation.table?.tableNumber || "-"}
                  </td>

                  <td>{reservation.reservationDate}</td>

                  <td>{reservation.timeSlot}</td>

                  <td>{reservation.guests}</td>

                  <td>

                    <span
                      className={
                        reservation.status === "Booked"
                          ? "status booked"
                          : "status cancelled"
                      }
                    >
                      {reservation.status}
                    </span>

                  </td>

                  <td>

                    <button
                      className="update-btn"
                      onClick={() =>
                        updateReservation(reservation)
                      }
                    >
                      Update
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AdminReservationTable;