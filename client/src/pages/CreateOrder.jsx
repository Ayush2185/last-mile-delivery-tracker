import { useState } from "react";
import axios from "axios";

function CreateOrder() {

    const token = localStorage.getItem("token");

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        pickupAddress: "",

        dropAddress: "",

        pickupPincode: "",

        dropPincode: "",

        length: "",

        breadth: "",

        height: "",

        actualWeight: "",

        orderType: "B2C",

        paymentType: "Prepaid"

    });

    const [result, setResult] = useState(null);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const res = await axios.post(

                "http://localhost:5000/api/orders",

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setResult(res.data);

            alert("Order Created Successfully");

            setFormData({

                pickupAddress: "",

                dropAddress: "",

                pickupPincode: "",

                dropPincode: "",

                length: "",

                breadth: "",

                height: "",

                actualWeight: "",

                orderType: "B2C",

                paymentType: "Prepaid"

            });

        }

        catch (error) {

            alert(error.response?.data?.message || "Something went wrong");

        }

        setLoading(false);

    };

    return (

        <div
            style={{
                width: "700px",
                margin: "30px auto",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                background: "#fff"
            }}
        >

            <h1>Create Order</h1>

            <form onSubmit={handleSubmit}>

                <input
                    required
                    type="text"
                    name="pickupAddress"
                    placeholder="Pickup Address"
                    value={formData.pickupAddress}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="text"
                    name="dropAddress"
                    placeholder="Drop Address"
                    value={formData.dropAddress}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="text"
                    name="pickupPincode"
                    placeholder="Pickup Pincode"
                    value={formData.pickupPincode}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="text"
                    name="dropPincode"
                    placeholder="Drop Pincode"
                    value={formData.dropPincode}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="number"
                    name="length"
                    placeholder="Length (cm)"
                    value={formData.length}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="number"
                    name="breadth"
                    placeholder="Breadth (cm)"
                    value={formData.breadth}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="number"
                    name="height"
                    placeholder="Height (cm)"
                    value={formData.height}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <input
                    required
                    type="number"
                    name="actualWeight"
                    placeholder="Actual Weight (kg)"
                    value={formData.actualWeight}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                />

                <br /><br />

                <select
                    required
                    name="orderType"
                    value={formData.orderType}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                >
                    <option value="B2B">B2B</option>
                    <option value="B2C">B2C</option>
                </select>

                <br /><br />

                <select
                    required
                    name="paymentType"
                    value={formData.paymentType}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px" }}
                >
                    <option value="Prepaid">Prepaid</option>
                    <option value="COD">COD</option>
                </select>

                <br /><br />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "12px",
                        background: "#1976d2",
                        color: "white",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Creating Order..." : "Create Order"}
                </button>

            </form>
                        {result && (

                <div
                    style={{
                        marginTop: "30px",
                        padding: "20px",
                        border: "2px solid green",
                        borderRadius: "10px",
                        background: "#f8fff8"
                    }}
                >

                    <h2>✅ Order Created Successfully</h2>

                    <hr />

                    <p>
                        <strong>Order ID :</strong>
                        {" "}
                        {result.order._id}
                    </p>

                    <p>
                        <strong>Status :</strong>
                        {" "}
                        {result.order.status}
                    </p>

                    <p>
                        <strong>Delivery Charge :</strong>
                        {" "}
                        ₹{result.priceBreakdown.deliveryCharge}
                    </p>

                    <p>
                        <strong>Base Rate :</strong>
                        {" "}
                        ₹{result.priceBreakdown.baseRate}
                    </p>

                    <p>
                        <strong>Per Kg Rate :</strong>
                        {" "}
                        ₹{result.priceBreakdown.perKgRate}
                    </p>

                    <p>
                        <strong>COD Charge :</strong>
                        {" "}
                        ₹{result.priceBreakdown.codCharge}
                    </p>

                    <p>
                        <strong>Volumetric Weight :</strong>
                        {" "}
                        {result.priceBreakdown.volumetricWeight} kg
                    </p>

                    <p>
                        <strong>Billable Weight :</strong>
                        {" "}
                        {result.priceBreakdown.billableWeight} kg
                    </p>

                    <hr />

                    <h3>Assigned Delivery Agent</h3>

                    {

                        result.assignedAgent ?

                        <div>

                            <p>

                                <strong>Name :</strong>

                                {" "}

                                {result.assignedAgent.name}

                            </p>

                            <p>

                                <strong>Email :</strong>

                                {" "}

                                {result.assignedAgent.email}

                            </p>

                            <p>

                                <strong>Phone :</strong>

                                {" "}

                                {result.assignedAgent.phone}

                            </p>

                        </div>

                        :

                        <p>

                            No Delivery Agent Assigned Yet

                        </p>

                    }

                </div>

            )}

        </div>

    );

}

export default CreateOrder;