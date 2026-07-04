import { useState } from "react";
import Navbar from "../components/Navbar";
import ReservationForm from "../components/ReservationForm";
import ReservationTable from "../components/ReservationTable";

function CustomerDashboard() {

  const [refresh, setRefresh] = useState(false);

  const reloadReservations = () => {
    setRefresh(!refresh);
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        <h2 className="page-title">
          Customer Dashboard
        </h2>

        <ReservationForm
          reloadReservations={reloadReservations}
        />

        <ReservationTable
          refresh={refresh}
          reloadReservations={reloadReservations}
        />

      </div>

    </>
  );
}

export default CustomerDashboard;