const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let products = [
    { id: 1, name: "Laptop", price: 900 },
    { id: 2, name: "Mouse", price: 25 }
];

// GET all products
app.get("/products", (req, res) => {
    res.json(products);
});

// GET product by ID
app.get("/products/:id", (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(product);
});

// CREATE product
app.post("/products", (req, res) => {
    const { name, price } = req.body;
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        price: parseFloat(price)
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// UPDATE product
app.put("/products/:id", (req, res) => {
    const { name, price } = req.body;
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index === -1) return res.status(404).json({ error: "Producto no encontrado" });
    
    products[index] = { ...products[index], name, price: parseFloat(price) };
    res.json(products[index]);
});

// DELETE product
app.delete("/products/:id", (req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index === -1) return res.status(404).json({ error: "Producto no encontrado" });
    
    const deleted = products.splice(index, 1);
    res.json({ message: "Producto eliminado", product: deleted[0] });
});

app.listen(3001, () => {
    console.log("ProductService corriendo en puerto 3001");
});