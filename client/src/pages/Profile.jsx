import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function Profile() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <div className="dashboard">

            <div className="header">

                <div>

                    <h1 className="title">
                        👤 My Profile
                    </h1>

                    <p className="subtitle">
                        View your account information
                    </p>

                </div>

                <button
                    className="logoutBtn"
                    onClick={() => navigate("/customer")}
                >
                    ⬅ Back
                </button>

            </div>

            <div
                style={{
                    maxWidth: "700px",
                    margin: "40px auto",
                    background: "#fff",
                    padding: "40px",
                    borderRadius: "15px",
                    boxShadow: "0 5px 15px rgba(0,0,0,.1)"
                }}
            >

                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "30px"
                    }}
                >

                    <div
                        style={{
                            width: "120px",
                            height: "120px",
                            borderRadius: "50%",
                            background: "#2563eb",
                            color: "#fff",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "50px",
                            margin: "auto"
                        }}
                    >
                        👤
                    </div>

                    <h2 style={{ marginTop: "20px" }}>
                        {user?.name}
                    </h2>

                    <p style={{ color: "#666" }}>
                        {user?.role?.toUpperCase()}
                    </p>

                </div>

                <table
                    style={{
                        width: "100%",
                        fontSize: "18px",
                        borderCollapse: "collapse"
                    }}
                >

                    <tbody>

                        <tr style={{ height: "55px" }}>
                            <td><b>Name</b></td>
                            <td>{user?.name}</td>
                        </tr>

                        <tr style={{ height: "55px" }}>
                            <td><b>Email</b></td>
                            <td>{user?.email}</td>
                        </tr>

                        <tr style={{ height: "55px" }}>
                            <td><b>Phone</b></td>
                            <td>{user?.phone}</td>
                        </tr>

                        <tr style={{ height: "55px" }}>
                            <td><b>Role</b></td>
                            <td style={{ textTransform: "capitalize" }}>
                                {user?.role}
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Profile;