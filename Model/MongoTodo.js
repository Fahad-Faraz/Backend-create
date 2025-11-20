const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    todo:String,
    description: String,
});
const MongoTodo =  mongoose.model("Todo", todoSchema);

module.exports = MongoTodo;
