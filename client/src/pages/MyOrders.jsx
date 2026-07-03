import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function MyOrders() {

    const token = localStorage.getItem("token");

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/orders/my-orders",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setOrders(res.data.orders);

        }

        catch (error) {

            alert(error.response?.data?.message || "Unable to fetch orders");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>📦 My Orders</h1>

            {

                loading ?

                (

                    <h2>Loading...</h2>

                )

                :

                orders.length === 0 ?

                (

                    <h2>No Orders Found</h2>

                )

                :

                (

                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            marginTop: "20px"
                        }}
                    >

                        <thead>

                            <tr>

                                <th>Order ID</th>

                                <th>Pickup</th>

                                <th>Drop</th>

                                <th>Status</th>

                                <th>Delivery Charge</th>

                                <th>Agent</th>

                                <th>Created On</th>

                                <th>Track</th>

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

                                        <td>

                                            {

                                                order.agent

                                                    ?

                                                    order.agent.name

                                                    :

                                                    "Not Assigned"

                                            }

                                        </td>

                                        <td>

                                            {

                                                new Date(order.createdAt)
                                                .toLocaleDateString()

                                            }

                                        </td>

                                        <td>

                                            <Link
                                                to={`/tracking/${order._id}`}
                                            >

                                                <button>

                                                    📍 Track

                                                </button>

                                            </Link>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                )

            }

        </div>

    );

}

export default MyOrders;