import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import DashboardCard from "../components/DashboardCard";
import "../styles/dashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const user = JSON.parse(localStorage.getItem("user"));

    const [stats, setStats] = useState({

        totalOrders: 0,

        totalAgents: 0,

        totalZones: 0,

        totalRateCards: 0

    });

    useEffect(() => {

        fetchDashboardStats();

    }, []);

    const fetchDashboardStats = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/dashboard/stats",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setStats(res.data.stats);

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

                        Welcome, {user?.name}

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

                <DashboardCard

                    icon="📦"

                    title="Total Orders"

                    value={stats.totalOrders}

                />

                <DashboardCard

                    icon="🚚"

                    title="Delivery Agents"

                    value={stats.totalAgents}

                />

                <DashboardCard

                    icon="🌍"

                    title="Zones"

                    value={stats.totalZones}

                />

                <DashboardCard

                    icon="💰"

                    title="Rate Cards"

                    value={stats.totalRateCards}

                />

            </div>

            <h2 style={{ marginBottom: "20px" }}>

                Management

            </h2>

            <div className="menu">

                <Link to="/zones">

                    <button>

                        🌍 Manage Zones

                    </button>

                </Link>

                <Link to="/ratecards">

                    <button>

                        💰 Rate Cards

                    </button>

                </Link>

                <Link to="/agents">

                    <button>

                        🚚 Delivery Agents

                    </button>

                </Link>

                <Link to="/admin/orders">

                    <button>

                        📦 All Orders

                    </button>

                </Link>

            </div>

        </div>

    );

}

export default AdminDashboard;