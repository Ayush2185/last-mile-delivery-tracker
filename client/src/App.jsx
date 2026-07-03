import { BrowserRouter, Routes, Route } from "react-router-dom";
import Zones from "./pages/Zones";
import RateCards from "./pages/RateCards";
import Agents from "./pages/Agents";
import AdminOrders from "./pages/AdminOrders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import Profile from "./pages/Profile";
import MyOrders from "./pages/MyOrders";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AgentDashboard from "./pages/AgentDashboard";
import CreateOrder from "./pages/CreateOrder";
import Orders from "./pages/Orders";
import Tracking from "./pages/Tracking";
import AgentOrderDetails from "./pages/AgentOrderDetails";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/customer" element={<CustomerDashboard />} />

                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/my-orders" element={<MyOrders />} />

                <Route path="/agent" element={<AgentDashboard />} />

                <Route path="/create-order" element={<CreateOrder />} />

                <Route path="/orders" element={<Orders />} />

                <Route path="/tracking/:id" element={<Tracking />} />

                <Route path="/zones" element={<Zones />} />
                <Route path="/login" element={<Login />} />
                <Route path="/ratecards" element={<RateCards />} />

                <Route path="/agents" element={<Agents />} />

                <Route path="/admin/orders" element={<AdminOrders />} />

                <Route path="/agent/order/:id" element={<AgentOrderDetails />}
/>

            </Routes>

        </BrowserRouter>

    );

}

export default App;