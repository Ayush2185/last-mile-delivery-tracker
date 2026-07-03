import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Tracking() {

    const { id } = useParams();

    const token = localStorage.getItem("token");

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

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

        }

        catch(error){

            alert(error.response?.data?.message || "Unable to fetch tracking");

        }

        setLoading(false);

    };

    return (

        <div style={{padding:"30px"}}>

            <h1>📍 Order Tracking</h1>

            {

                loading ?

                <h2>Loading...</h2>

                :

                history.length===0 ?

                <h2>No Tracking History</h2>

                :

                history.map((item,index)=>(

                    <div

                        key={item._id}

                        style={{

                            borderLeft:"4px solid green",

                            marginBottom:"20px",

                            paddingLeft:"20px"

                        }}

                    >

                        <h3>

                            {index+1}. {item.status}

                        </h3>

                        <p>

                            Updated By :

                            {

                                item.actor ?

                                item.actor.name

                                :

                                "System"

                            }

                        </p>

                        <p>

                            Role :

                            {

                                item.actor ?

                                item.actor.role

                                :

                                "-"

                            }

                        </p>

                        <p>

                            Remarks :

                            {item.remarks}

                        </p>

                        <p>

                            {new Date(item.createdAt).toLocaleString()}

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default Tracking;