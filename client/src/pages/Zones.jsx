import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/dashboard.css";

function Zones() {

    const [zones, setZones] = useState([]);

    const [zoneName, setZoneName] = useState("");

    const [pincodes, setPincodes] = useState("");

    const token = localStorage.getItem("token");

    const fetchZones = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/zones",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setZones(res.data.zones);

        }

        catch (error) {

            toast.error("Unable to fetch zones");

        }

    };

    useEffect(() => {

        fetchZones();

    }, []);

    const createZone = async (e) => {

        e.preventDefault();

        try {

            await axios.post(

                "http://localhost:5000/api/zones",

                {

                    zoneName,

                    pincodes: pincodes
                        .split(",")
                        .map(pin => pin.trim())

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Zone Created Successfully");

            setZoneName("");

            setPincodes("");

            fetchZones();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Unable to create zone"

            );

        }

    };

    return (

        <div className="dashboard">

            <h1 className="title">

                🌍 Zone Management

            </h1>

            <p className="subtitle">

                Create delivery zones and assign pincodes.

            </p>

            <div
                style={{
                    background: "#fff",
                    padding: "25px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,.08)",
                    marginBottom: "30px"
                }}
            >

                <h2>Add New Zone</h2>

                <form onSubmit={createZone}>

                    <input

                        type="text"

                        placeholder="Zone Name"

                        value={zoneName}

                        onChange={(e) => setZoneName(e.target.value)}

                        required

                        style={inputStyle}

                    />

                    <input

                        type="text"

                        placeholder="Pincodes (208001,208002)"

                        value={pincodes}

                        onChange={(e) => setPincodes(e.target.value)}

                        required

                        style={inputStyle}

                    />

                    <button
                        className="logoutBtn"
                        style={{
                            marginTop: "15px",
                            background: "#2563eb"
                        }}
                    >

                        ➕ Create Zone

                    </button>

                </form>

            </div>

            <h2 style={{ marginBottom: "20px" }}>

                All Zones

            </h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit,minmax(280px,1fr))",
                    gap: "20px"
                }}
            >

                {

                    zones.map((zone) => (

                        <div

                            key={zone._id}

                            style={{

                                background: "#fff",

                                borderRadius: "12px",

                                padding: "20px",

                                boxShadow:
                                    "0 4px 12px rgba(0,0,0,.08)"

                            }}

                        >

                            <h3
                                style={{
                                    color: "#2563eb",
                                    marginBottom: "10px"
                                }}
                            >

                                🌍 {zone.zoneName}

                            </h3>

                            <p>

                                <b>Pincodes</b>

                            </p>

                            <p
                                style={{
                                    color: "#555"
                                }}
                            >

                                {zone.pincodes.join(", ")}

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

const inputStyle = {

    width: "100%",

    padding: "12px",

    marginTop: "15px",

    borderRadius: "8px",

    border: "1px solid #ddd",

    fontSize: "15px",

    boxSizing: "border-box"

};

export default Zones;