const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Customer = require("./models/customer");

const app = express();

app.use(cors());

app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/coralgrill")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));
app.get("/", (req, res) => {
    res.send("Coral Grill API is Running");
});
app.get("/customers", async (req, res) => {
    try {
        const customers = await Customer.find();
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.get("/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        res.json(customer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.post("/customers", async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();
        res.json(customer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.put("/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(customer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.delete("/customers/:id", async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: "Customer Deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});