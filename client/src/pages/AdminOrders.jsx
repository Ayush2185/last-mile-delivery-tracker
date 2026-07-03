import { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {

    const token = localStorage.getItem("token");

    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/orders",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(res.data.orders);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchOrders();

    }, []);

    return (

        <div style={{ padding: "30px" }}>

            <h1>📦 All Orders</h1>

            <table
                border="1"
                cellPadding="10"
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th>Order ID</th>

                        <th>Customer</th>

                        <th>Agent</th>

                        <th>Pickup</th>

                        <th>Drop</th>

                        <th>Status</th>

                        <th>Amount</th>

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

                                    {order.agent
                                        ? order.agent.name
                                        : "Not Assigned"}

                                </td>

                                <td>

                                    {order.pickupAddress}

                                </td>

                                <td>

                                    {order.dropAddress}

                                </td>

                                <td>

                                    {order.status}

                                </td>

                                <td>

                                    ₹{order.deliveryCharge}

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default AdminOrders;