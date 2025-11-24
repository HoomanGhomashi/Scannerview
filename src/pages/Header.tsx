import { Link, useNavigate } from "react-router-dom";
import "../styles/Header.css";

export const Header = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/signup");
    };

    return (
        <div className="layout">

            {/* Top Bar */}
            <header className="topbar">
                <h2>
                    {user?.username ? `Welcome ${user.username}` : "Welcome Guest"}
                </h2>

                <button
                    className="auth-btn"
                    onClick={user ? handleLogout : () => navigate("/signup")}
                >
                    {user ? "Logout" : "Signup / Login"}
                </button>
            </header>

            {/* Sidebar */}
            <aside className="sidebar">
                <Link to="/" className="nav-item">
                    🏠 <span>Home</span>
                </Link>

                <Link to="/dashboard" className="nav-item">
                    📊 <span>Dashboard</span>
                </Link>

                <Link to="/userinfo" className="nav-item">
                    👤 <span>User Info</span>
                </Link>
                <Link to="/scan" className="nav-item">
                    3D📷 <span>Scan</span>
                </Link>
            </aside>

        </div>
    );
};
