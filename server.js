require("dotenv").config();   // Load .env first

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

/* ===============================
   MIDDLEWARE
================================ */
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* ===============================
   CONNECT TO MONGODB (ATLAS)
================================ */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected ✅"))
.catch((err) => console.log("MongoDB Error ❌:", err));

/* ===============================
   CREATE ORDER SCHEMA
================================ */
const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    items: { type: Array, required: true },
    totalAmount: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

/* ===============================
   TEST ROUTE
================================ */
app.get("/api/test", (req, res) => {
    res.json({ message: "Backend is running 🚀" });
});

/* ===============================
   CREATE ORDER API
================================ */
app.post("/api/order", async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();

        res.status(201).json({
            success: true,
            message: "Order saved successfully ✅"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error saving order ❌"
        });
    }
});

/* ===============================
   START SERVER
================================ */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});