import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function AgentOrderDetails() {

    const { id } = useParams();

    const token = localStorage.getItem("token");

    const [history, setHistory] = useState([]);
    const [status, setStatus] = useState("");
    const [remarks, setRemarks] = useState("");

    useEffect(() => {
        fetchTracking();
    }, []);

    const fetchTracking = async () => {

        try {

            const res = await axios.get(
                `http://localhost:5000/api/tracking/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setHistory(res.data.history);

        } catch (error) {

            alert(error.response?.data?.message || "Unable to fetch tracking history");

        }

    };

    const updateStatus = async () => {

        if (!status) {
            return alert("Please select a status.");
        }

        try {

            await axios.patch(
                `http://localhost:5000/api/tracking/${id}`,
                {
                    status,
                    remarks
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Status Updated Successfully");

            setStatus("");
            setRemarks("");

            fetchTracking();

        } catch (error) {

            alert(error.response?.data?.message || "Unable to update status");

        }

    };

    return (

        <div
            style={{
                padding: "30px",
                maxWidth: "800px",
                margin: "auto"
            }}
        >

            <h1>🚚 Update Order Status</h1>

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={{
                    width: "250px",
                    padding: "8px"
                }}
            >

                <option value="">Select Status</option>

                <option>Picked Up</option>

                <option>In Transit</option>

                <option>Out For Delivery</option>

                <option>Delivered</option>

                <option>Failed</option>

            </select>

            <br /><br />

            <textarea
                placeholder="Remarks"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows="4"
                style={{
                    width: "100%",
                    padding: "10px"
                }}
            />

            <br /><br />

            <button
                onClick={updateStatus}
                style={{
                    padding: "10px 20px",
                    cursor: "pointer"
                }}
            >
                Update Status
            </button>

            <hr />

            <h2>📍 Tracking History</h2>

            {

                history.length === 0 ?

                (

                    <p>No Tracking History</p>

                )

                :

                (

                    history.map((item) => (

                        <div
                            key={item._id}
                            style={{
                                borderLeft: "4px solid green",
                                paddingLeft: "15px",
                                marginBottom: "20px",
                                background: "#f8f8f8",
                                padding: "15px",
                                borderRadius: "5px"
                            }}
                        >

                            <h3>{item.status}</h3>

                            <p>

                                <strong>Remarks:</strong>{" "}

                                {item.remarks || "No remarks"}

                            </p>

                            <p>

                                <strong>Updated By:</strong>{" "}

                                {item.actor?.name} ({item.actor?.role})

                            </p>

                            <small>

                                {new Date(item.createdAt).toLocaleString()}

                            </small>

                        </div>

                    ))

                )

            }

        </div>

    );

}

export default AgentOrderDetails;