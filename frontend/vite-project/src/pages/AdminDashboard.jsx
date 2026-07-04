import Navbar from "../components/Navbar";
import AdminReservationTable from "../components/AdminReservationTable";

function AdminDashboard() {

  return (

    <>
      <Navbar />

      <div className="dashboard-container">

        <h2 className="page-title">
          Admin Dashboard
        </h2>

        <AdminReservationTable />

      </div>

    </>

  );

}

export default AdminDashboard;