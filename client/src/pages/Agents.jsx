import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Agents() {

    const token = localStorage.getItem("token");

    const [agents, setAgents] = useState([]);

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        phone: "",
        password: "",
        zone: ""

    });

    useEffect(() => {

        fetchAgents();

    }, []);

    const fetchAgents = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/agents",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setAgents(res.data.agents);

        }

        catch (error) {

            console.log(error);

            toast.error("Unable to fetch agents");

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const createAgent = async (e) => {

        e.preventDefault();

        try {

            await axios.post(

                "http://localhost:5000/api/agents",

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Agent Created Successfully");

            setFormData({

                name: "",

                email: "",

                phone: "",

                password: "",

                zone: ""

            });

            fetchAgents();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Error Creating Agent"

            );

        }

    };

    const deleteAgent = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this agent?"

        );

        if (!confirmDelete) return;

        try {

            await axios.delete(

                `http://localhost:5000/api/agents/${id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Agent Deleted Successfully");

            fetchAgents();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Unable to delete agent"

            );

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>🚚 Delivery Agents</h1>

            <form onSubmit={createAgent}>

                <input

                    type="text"

                    name="name"

                    placeholder="Agent Name"

                    value={formData.name}

                    onChange={handleChange}

                    required

                />

                <br /><br />

                <input

                    type="email"

                    name="email"

                    placeholder="Email"

                    value={formData.email}

                    onChange={handleChange}

                    required

                />

                <br /><br />

                <input

                    type="text"

                    name="phone"

                    placeholder="Phone"

                    value={formData.phone}

                    onChange={handleChange}

                    required

                />

                <br /><br />

                <input

                    type="password"

                    name="password"

                    placeholder="Password"

                    value={formData.password}

                    onChange={handleChange}

                    required

                />

                <br /><br />

                <input

                    type="text"

                    name="zone"

                    placeholder="Zone"

                    value={formData.zone}

                    onChange={handleChange}

                    required

                />

                <br /><br />

                <button>

                    ➕ Create Agent

                </button>

            </form>

            <hr />

            <h2>Available Agents</h2>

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

                        <th>Name</th>

                        <th>Email</th>

                        <th>Phone</th>

                        <th>Zone</th>

                        <th>Available</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        agents.map((agent) => (

                            <tr key={agent._id}>

                                <td>

                                    {agent.name}

                                </td>

                                <td>

                                    {agent.email}

                                </td>

                                <td>

                                    {agent.phone}

                                </td>

                                <td>

                                    {agent.zone}

                                </td>

                                <td>

                                    {

                                        agent.available

                                            ? "🟢 Yes"

                                            : "🔴 No"

                                    }

                                </td>

                                <td>

                                    <button

                                        onClick={() => deleteAgent(agent._id)}

                                        style={{

                                            background: "#dc2626",

                                            color: "#fff",

                                            border: "none",

                                            padding: "8px 15px",

                                            borderRadius: "6px",

                                            cursor: "pointer"

                                        }}

                                    >

                                        🗑 Delete

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Agents;