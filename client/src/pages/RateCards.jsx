import { useEffect, useState } from "react";
import axios from "axios";

function RateCards() {

    const token = localStorage.getItem("token");

    const [zones, setZones] = useState([]);
    const [rateCards, setRateCards] = useState([]);

    const [formData, setFormData] = useState({
        fromZone: "",
        toZone: "",
        orderType: "B2C",
        baseRate: "",
        perKgRate: "",
        codCharge: ""
    });

    useEffect(() => {
        fetchZones();
        fetchRateCards();
    }, []);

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

        } catch (error) {
            console.log(error);
        }
    };

    const fetchRateCards = async () => {
        try {

            const res = await axios.get(
                "http://localhost:5000/api/ratecards",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setRateCards(res.data.rateCards);

        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:5000/api/ratecards",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Rate Card Created");

            setFormData({
                fromZone: "",
                toZone: "",
                orderType: "B2C",
                baseRate: "",
                perKgRate: "",
                codCharge: ""
            });

            fetchRateCards();

        } catch (error) {

            alert(error.response?.data?.message || "Error");

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>Rate Card Management</h1>

            <form onSubmit={handleSubmit}>

                <select
                    name="fromZone"
                    value={formData.fromZone}
                    onChange={handleChange}
                >
                    <option value="">Select From Zone</option>

                    {zones.map(zone => (
                        <option
                            key={zone._id}
                            value={zone._id}
                        >
                            {zone.zoneName}
                        </option>
                    ))}

                </select>

                <br /><br />

                <select
                    name="toZone"
                    value={formData.toZone}
                    onChange={handleChange}
                >
                    <option value="">Select To Zone</option>

                    {zones.map(zone => (
                        <option
                            key={zone._id}
                            value={zone._id}
                        >
                            {zone.zoneName}
                        </option>
                    ))}

                </select>

                <br /><br />

                <select
                    name="orderType"
                    value={formData.orderType}
                    onChange={handleChange}
                >
                    <option>B2B</option>
                    <option>B2C</option>
                </select>

                <br /><br />

                <input
                    type="number"
                    name="baseRate"
                    placeholder="Base Rate"
                    value={formData.baseRate}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="perKgRate"
                    placeholder="Per Kg Rate"
                    value={formData.perKgRate}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="codCharge"
                    placeholder="COD Charge"
                    value={formData.codCharge}
                    onChange={handleChange}
                />

                <br /><br />

                <button>Create Rate Card</button>

            </form>

            <hr />

            <h2>Existing Rate Cards</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>From</th>
                        <th>To</th>
                        <th>Order Type</th>
                        <th>Base</th>
                        <th>Per Kg</th>
                        <th>COD</th>
                    </tr>
                </thead>

                <tbody>

                    {rateCards.map(card => (

                        <tr key={card._id}>

                            <td>{card.fromZone?.zoneName}</td>

                            <td>{card.toZone?.zoneName}</td>

                            <td>{card.orderType}</td>

                            <td>₹{card.baseRate}</td>

                            <td>₹{card.perKgRate}</td>

                            <td>₹{card.codCharge}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default RateCards;