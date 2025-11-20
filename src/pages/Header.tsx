import { Link, useNavigate } from "react-router-dom";
import React from "react";

export const Header = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const handleLogout = () => {
        // localStorage.removeItem("user");
        navigate("/signup");

    };
    return (
        <header className="header">
            <h2>{user ? `Welcome ${user}` : " Welcome Guest"}</h2>

            <nav>
                <Link to="/">Home</Link> |{" "}
                <button onClick={user ? handleLogout : () => navigate("/signup")}>
                    {user ? "Logout" : "Signup / Login"}
                </button>
            </nav>
        </header>
    );
}