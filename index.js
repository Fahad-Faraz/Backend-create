const express = require("express");
const connectDB = require("./config/mongodb.js");
const MongoTodo = require("./Model/MongoTodo.js");
const app = express();
const PORT = 8080;

app.use(express.json());
connectDB();


app.post("/create", async (req, res) => {
    await MongoTodo.create({
        todo: req.body.todo,
        description: req.body.description,
    });
    res.json({ message: "Todo created successfully" });
});


app.put("/update/:id", async (req, res) => {
    await MongoTodo.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Todo updated successfully" });
});


app.delete("/delete/:id", async (req, res) => {
    await MongoTodo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo has been deleted successfully" });
});

app.listen(PORT, () => {
    console.log("server is running");
});
