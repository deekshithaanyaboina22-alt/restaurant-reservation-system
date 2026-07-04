import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  return (

    <nav className="navbar">

      <div className="navbar-left">

        <h2>Restaurant Reservation</h2>

      </div>

      <div className="navbar-right">

        <span className="user-role">

          {user?.role === "admin"
            ? "Administrator"
            : "Customer"}

        </span>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>

  );

}

export default Navbar;