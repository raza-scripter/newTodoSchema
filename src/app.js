const express = require("express");
const app = express();
const { connectDB } = require("./config/database");
const { Todos } = require("./model/todoSchema");

app.use(express.json());

app.post("/todos", async (req, res) => {
  const data = req.body;

  try {
    const todo = await Todos(data);

    await todo.save();

    res.send({
      message: "Todo added successfully",
      todo,
    });
  } catch (error) {
    res.send({
      message: "Error Adding note in database",
      error,
    });
  }
});

app.get("/get-todos", async (req, res) => {
  try {
    const todos = await Todos.find({});

    res.send({
      todos,
    });
  } catch (error) {
    res.send({
      message: "Error Fetching todos",
      error,
    });
  }
});

app.delete("/delete-todo/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const todoDeleted = await Todos.findByIdAndDelete(id);

    res.send({
      message: "Todo Deleted Successfully",
      todoDeleted,
    });
  } catch (error) {
    res.send({
      message: "Error deleting todo",
      error,
    });
  }
});

app.patch("/edit-todo/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const editTodo = await Todos.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true }
    );

    res.send({
      message: "Todo updated successfully",
      editTodo,
    });
  } catch (error) {
    res.send({
      message: "Error Updating todo",
      error,
    });
  }
});

connectDB()
  .then(() => {
    console.log("Successfully connected to database");

    app.listen(3000, () => {
      console.log("Server is listening on port 3000");
    });
  })
  .catch((err) => {
    console.log("Error connecting to DB");
  });
