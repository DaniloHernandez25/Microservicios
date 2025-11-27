const express = require("express");
const axios = require("axios");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let orders = [];

// GET all orders
app.get("/orders", (req, res) => {
    res.json(orders);
});

// GET order by ID
app.get("/orders/:id", (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (!order) return res.status(404).json({ error: "Orden no encontrada" });
    res.json(order);
});

// CREATE order
app.post("/orders", async (req, res) => {
    const { productId } = req.body;

    try {
        const response = await axios.get("http://localhost:3001/products");
        const product = response.data.find(p => p.id === productId);

        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        const order = {
            id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
            product,
            date: new Date()
        };

        orders.push(order);
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ error: "Error al crear la orden" });
    }
});

// DELETE order
app.delete("/orders/:id", (req, res) => {
    const index = orders.findIndex(o => o.id === parseInt(req.params.id));
    
    if (index === -1) return res.status(404).json({ error: "Orden no encontrada" });
    
    const deleted = orders.splice(index, 1);
    res.json({ message: "Orden eliminada", order: deleted[0] });
});

app.listen(3002, () => {
    console.log("OrderService corriendo en puerto 3002");
});