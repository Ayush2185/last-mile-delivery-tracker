# 🚚 Last Mile Delivery Tracker

A full-stack **MERN Stack** application for managing last-mile deliveries with role-based access for **Admin**, **Delivery Agents**, and **Customers**.

---
## 🌟 Project Overview

Last Mile Delivery Tracker is a MERN Stack web application designed to simplify the last-mile delivery process.
It provides separate dashboards for Admin, Delivery Agents, and Customers with features such as order management,
delivery tracking, automatic email notifications, and secure role-based authentication.

## 📌 Features

### 👨‍💼 Admin
- Secure Admin Login
- Dashboard with system statistics
- Create & Delete Delivery Agents
- Manage Delivery Zones
- Manage Rate Cards
- View All Orders

### 🚚 Delivery Agent
- Secure Agent Login
- View Assigned Orders
- Update Order Status
- Toggle Availability
- Automatically send email notifications to customers after every status update

### 👤 Customer
- Register & Login
- Create Delivery Orders
- Track Order Status
- View Order History
- Receive email notifications for order updates

---
## 🔗 Repository

https://github.com/Ayush2185/last-mile-delivery-tracker

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer
- bcryptjs

---

## 🚀 Installation

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

## 👨‍💼 Demo Credentials

### Admin

**Email**

```
admin@gmail.com
```

**Password**

```
123456
```

> **Note:** These credentials are provided only for demonstration and project evaluation purposes.

---

## 📧 Email Notifications

Customers automatically receive email notifications when the delivery agent updates the order status, including:

- 📦 Order Assigned
- 📍 Picked Up
- 🚚 Out for Delivery
- ✅ Delivered

---

## 🔒 Security

- JWT Authentication
- Passwords encrypted using bcrypt
- Role-based authorization (Admin, Agent, Customer)

---



## 👨‍💻 Developed By

**Ayush**

B.Tech – Computer Science & Engineering (AI & ML)

Pranveer Singh Institute of Technology (PSIT), Kanpur

---
