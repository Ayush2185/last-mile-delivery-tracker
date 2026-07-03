import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

function AgentDashboard() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    const [orders, setOrders] = useState([]);
    const [available, setAvailable] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/agents/assigned-orders",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(res.data.orders);

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to fetch assigned orders"
            );

        }

        finally {

            setLoading(false);

        }

    };

    const changeAvailability = async () => {

        try {

            const res = await axios.patch(
                "http://localhost:5000/api/agents/availability",
                {
                    available: !available
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAvailable(res.data.agent.available);

            toast.success("Availability Updated");

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to update availability"
            );

        }

    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    };

    const delivered = orders.filter(
        order => order.status === "Delivered"
    ).length;

    const active = orders.filter(
        order =>
            order.status !== "Delivered" &&
            order.status !== "Failed"
    ).length;

    return (

        <div className="dashboard">

            <div className="header">

                <div>

                    <h1 className="title">
                        🚚 Last Mile Delivery Tracker
                    </h1>

                    <p className="subtitle">
                        Welcome, <b>{user?.name}</b>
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
                    title="Assigned Orders"
                    value={orders.length}
                />

                <StatCard
                    icon="🚚"
                    title="Active Orders"
                    value={active}
                />

                <StatCard
                    icon="✅"
                    title="Delivered"
                    value={delivered}
                />

            </div>

            <div style={{ marginBottom: "25px" }}>

                <button
                    className="logoutBtn"
                    style={{
                        background: available ? "#16a34a" : "#dc2626"
                    }}
                    onClick={changeAvailability}
                >
                    {available ? "🟢 Available" : "🔴 Unavailable"}
                </button>

            </div>

            <h2 style={{ marginBottom: "20px" }}>
                Assigned Orders
            </h2>

            {

                loading ?

                    <h2>Loading...</h2>

                :

                orders.length === 0 ?

                    <h2>No Assigned Orders</h2>

                :

                <table className="table">

                    <thead>

                        <tr>

                            <th>Order ID</th>

                            <th>Customer</th>

                            <th>Pickup</th>

                            <th>Drop</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            orders.map((order) => (

                                <tr key={order._id}>

                                    <td>
                                        {order._id.slice(-6)}
                                    </td>

                                    <td>
                                        {order.customer?.name}
                                    </td>

                                    <td>
                                        {order.pickupAddress}
                                    </td>

                                    <td>
                                        {order.dropAddress}
                                    </td>

                                    <td>

                                        <span
                                            style={{
                                                padding: "6px 12px",
                                                borderRadius: "20px",
                                                color: "#fff",
                                                fontWeight: "bold",
                                                background:
                                                    order.status === "Delivered"
                                                        ? "#16a34a"
                                                        : order.status === "Assigned"
                                                        ? "#2563eb"
                                                        : order.status === "Picked Up"
                                                        ? "#9333ea"
                                                        : order.status === "In Transit"
                                                        ? "#0ea5e9"
                                                        : order.status === "Out For Delivery"
                                                        ? "#ea580c"
                                                        : order.status === "Failed"
                                                        ? "#dc2626"
                                                        : "#6b7280"
                                            }}
                                        >
                                            {order.status}
                                        </span>

                                    </td>

                                    <td>

                                        <Link
                                            to={`/agent/order/${order._id}`}
                                        >

                                            <button>
                                                ✏️ Update
                                            </button>

                                        </Link>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            }

        </div>

    );

}

export default AgentDashboard;