import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <nav className="navbar">

            <div className="nav-left">

                <h2>Inventory Management System</h2>

                <div className="nav-links">

                    <Link to="/dashboard">Dashboard</Link>

                    {user?.role === "Admin" && (
                        <Link to="/users">Users</Link>
                    )}

                </div>

            </div>

            <div className="nav-right">

                

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;