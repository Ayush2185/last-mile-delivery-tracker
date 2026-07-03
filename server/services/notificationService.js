const transporter = require("../config/mail");

const sendOrderStatusEmail = async (

    email,

    customerName,

    orderId,

    status

) => {

    const statusColor =

        status === "Delivered"
            ? "#16a34a"
            : status === "Assigned"
            ? "#2563eb"
            : status === "Picked Up"
            ? "#9333ea"
            : status === "In Transit"
            ? "#0ea5e9"
            : status === "Out For Delivery"
            ? "#ea580c"
            : status === "Failed"
            ? "#dc2626"
            : "#6b7280";

    await transporter.sendMail({

        from: `"Last Mile Delivery Tracker" <${process.env.EMAIL_USER}>`,

        to: email,

        subject: `📦 Order Status Updated - ${status}`,

        html: `

        <div style="
            max-width:650px;
            margin:auto;
            font-family:Arial,Helvetica,sans-serif;
            border:1px solid #e5e7eb;
            border-radius:12px;
            overflow:hidden;
        ">

            <div style="
                background:#2563eb;
                color:white;
                padding:20px;
                text-align:center;
            ">

                <h1 style="margin:0;">
                    🚚 Last Mile Delivery Tracker
                </h1>

            </div>

            <div style="padding:30px;">

                <h2>Hello ${customerName}, 👋</h2>

                <p>

                    Your order status has been updated successfully.

                </p>

                <table
                    style="
                        width:100%;
                        border-collapse:collapse;
                        margin-top:20px;
                    "
                >

                    <tr>

                        <td
                            style="
                                padding:12px;
                                border:1px solid #ddd;
                                font-weight:bold;
                            "
                        >
                            Order ID
                        </td>

                        <td
                            style="
                                padding:12px;
                                border:1px solid #ddd;
                            "
                        >
                            ${orderId}
                        </td>

                    </tr>

                    <tr>

                        <td
                            style="
                                padding:12px;
                                border:1px solid #ddd;
                                font-weight:bold;
                            "
                        >
                            Current Status
                        </td>

                        <td
                            style="
                                padding:12px;
                                border:1px solid #ddd;
                                color:${statusColor};
                                font-weight:bold;
                            "
                        >
                            ${status}
                        </td>

                    </tr>

                </table>

                <div
                    style="
                        margin-top:30px;
                        padding:18px;
                        background:#f8fafc;
                        border-left:5px solid ${statusColor};
                    "
                >

                    <b>Status Update</b>

                    <p style="margin-top:10px;">

                        ${

                            status === "Assigned"

                                ? "A delivery agent has been assigned to your order."

                            : status === "Picked Up"

                                ? "Your package has been picked up by the delivery agent."

                            : status === "In Transit"

                                ? "Your package is currently on the way."

                            : status === "Out For Delivery"

                                ? "Your package is out for delivery and will arrive soon."

                            : status === "Delivered"

                                ? "Your package has been delivered successfully."

                            : status === "Failed"

                                ? "Delivery attempt failed. Please contact support."

                            : "Your order status has changed."

                        }

                    </p>

                </div>

                <br>

                <p>

                    Thank you for choosing

                    <b>Last Mile Delivery Tracker.</b>

                </p>

                <p>

                    Regards,

                    <br>

                    <b>Last Mile Delivery Team</b>

                </p>

            </div>

            <div style="
                background:#f3f4f6;
                text-align:center;
                padding:15px;
                color:#666;
                font-size:13px;
            ">

                © 2026 Last Mile Delivery Tracker

            </div>

        </div>

        `

    });

};

module.exports = sendOrderStatusEmail;