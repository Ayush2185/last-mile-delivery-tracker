import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/auth.css";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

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
                "http://localhost:5000/api/auth/login",
                formData
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            toast.success("Login Successful 🎉");

            setTimeout(() => {

                if (res.data.user.role === "admin") {

                    navigate("/admin");

                }

                else if (res.data.user.role === "agent") {

                    navigate("/agent");

                }

                else {

                    navigate("/customer");

                }

            }, 1000);

        }

        catch (error) {

            toast.error(
                error.response?.data?.message || "Login Failed"
            );

        }

        finally {

            setLoading(false);

        }

    };
    const loginAsDemoAdmin = async () => {

    setLoading(true);

    try {

        const res = await axios.post(

            "http://localhost:5000/api/auth/login",

            {

                email: "admin@gmail.com",

                password: "123456"

            }

        );

        localStorage.setItem(

            "token",

            res.data.token

        );

        localStorage.setItem(

            "user",

            JSON.stringify(res.data.user)

        );

        toast.success("Logged in as Demo Admin 🎉");

        setTimeout(() => {

            navigate("/admin");

        }, 1000);

    }

    catch (error) {

        toast.error(

            "Unable to login using demo account."

        );

    }

    finally {

        setLoading(false);

    }

};
    return (

        <div className="auth-container">

            <div className="auth-card">

                <h1>🚚 Last Mile Delivery</h1>

                <p>
                    Welcome Back! Login to continue
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="📧 Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="🔒 Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging In..." : "Login"}
                    </button>

                </form>

                <div className="auth-footer">

                    Don't have an account?{" "}

                    <Link to="/register">
                        Register
                    </Link>

                </div>
                <div
    style={{
        marginTop: "20px",
        padding: "18px",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        background: "#f8fafc"
    }}
>

    <h3
        style={{
            marginTop: 0,
            color: "#2563eb"
        }}
    >
        📌 Demo Access
    </h3>

    <p
        style={{
            color: "#555",
            fontSize: "14px",
            lineHeight: "1.6"
        }}
    >
        This application includes Admin, Agent and Customer modules.

        <br /><br />

        Click the button below to login as the demo administrator.

        <br /><br />

        <strong>
            This feature is available only for project demonstration and evaluation.
        </strong>

    </p>

    <button

        type="button"

        onClick={loginAsDemoAdmin}

        style={{

            width: "100%",

            padding: "12px",

            background: "#16a34a",

            color: "white",

            border: "none",

            borderRadius: "8px",

            cursor: "pointer",

            fontWeight: "bold",

            fontSize: "15px"

        }}

    >

        🚀 Login as Demo Admin

    </button>

</div>

            </div>

        </div>

    );

}

export default Login;