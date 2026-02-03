import express, { Express } from "express";

const app: Express = express();

app.use(express.json());

app.get("/api/v1/items", (req, res) => {
    res.send("Get all items");
});

app.post("/api/v1/items", (req, res) => {
    res.send("Create a new item");
});

app.put("/api/v1/items/:id", (req, res) => {
    res.send("Update an item");
});

app.delete("/api/v1/items/:id", (req, res) => {
    res.send("Delete an item");
});



export default app;