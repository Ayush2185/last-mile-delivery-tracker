import { Link } from "react-router-dom";

function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <div
            style={{
                padding: "30px"
            }}
        >

            <h1>
                Welcome {user?.name}
            </h1>

            <p>
                Role : {user?.role}
            </p>

            <hr />

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "30px"
                }}
            >

                <Link to="/create-order">

                    <button>

                        Create Order

                    </button>

                </Link>

                <Link to="/orders">

                    <button>

                        My Orders

                    </button>

                </Link>

            </div>

        </div>

    );

}

export default Dashboard;