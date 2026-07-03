import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

function CustomerDashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    const [stats, setStats] = useState({

        totalOrders: 0,

        assigned: 0,

        delivered: 0

    });

    useEffect(() => {

        fetchStats();

    }, []);

    const fetchStats = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/orders/my-orders",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            const orders = res.data.orders;

            const assigned = orders.filter(order =>
                order.status === "Assigned" ||
                order.status === "Picked Up" ||
                order.status === "In Transit" ||
                order.status === "Out For Delivery"
            ).length;

            const delivered = orders.filter(order =>
                order.status === "Delivered"
            ).length;

            setStats({

                totalOrders: orders.length,

                assigned,

                delivered

            });

        }

        catch (error) {

            console.log(error);

        }

    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <div className="dashboard">

            <div className="header">

                <div>

                    <h1 className="title">

                        🚚 Last Mile Delivery Tracker

                    </h1>

                    <p className="subtitle">

                        Welcome, <b>{user?.name}</b> 👋

                    </p>

                    <p className="subtitle">

                        {user?.email}

                    </p>

                </div>

                <button
                    className="logoutBtn"
                    onClick={logout}
                >
                    🚪 Logout
                </button>

            </div>

            <div className="cards">

                <StatCard
                    icon="📦"
                    title="My Orders"
                    value={stats.totalOrders}
                />

                <StatCard
                    icon="🚚"
                    title="Assigned"
                    value={stats.assigned}
                />

                <StatCard
                    icon="✅"
                    title="Delivered"
                    value={stats.delivered}
                />

            </div>

            <h2 style={{ marginBottom: "20px" }}>

                Quick Actions

            </h2>

            <div className="menu">

                <Link to="/create-order">

                    <button>

                        📦 Create Order

                    </button>

                </Link>

                <Link to="/my-orders">

                    <button>

                        📋 My Orders

                    </button>

                </Link>

                <Link to="/profile">

                    <button>

                        👤 My Profile

                    </button>

                </Link>

            </div>

        </div>

    );

}

export default CustomerDashboard;