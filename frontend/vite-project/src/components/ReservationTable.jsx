import { useEffect, useState } from "react";
import api from "../services/api";

function ReservationTable({ refresh, reloadReservations }) {

  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetchReservations();
  }, [refresh]);

  const fetchReservations = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await api.get(
        "/reservations/my",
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

  const cancelReservation = async (id) => {
    try {

      const token = localStorage.getItem("token");

      await api.put(
        `/reservations/cancel/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Reservation Cancelled");

      reloadReservations();

    } catch (error) {

      alert(error.response?.data?.message);

    }
  };

  return (

    <div className="dashboard-card">

      <div className="section-header">

        <h3>My Reservations</h3>

        <p>
          View and manage all your reservations.
        </p>

      </div>

      <div className="table-container">

        <table>

          <thead>

            <tr>

              <th>Table</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {reservations.length === 0 ? (

              <tr>

                <td colSpan="6" className="empty-message">

                  No reservations found.

                </td>

              </tr>

            ) : (

              reservations.map((reservation) => (

                <tr key={reservation._id}>

                  <td>
                    Table {reservation.table.tableNumber}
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
                      className="cancel-btn"
                      onClick={() =>
                        cancelReservation(reservation._id)
                      }
                    >
                      Cancel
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

export default ReservationTable;