const { Schema, default: mongoose } = require("mongoose");

const todoSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 20,
      trim: true,
    },

    completed: {
      type: Boolean,
      required: true,
    },
  },
  {
    collection: "Todos",
    timestamps: true,
  }
);

const Todos = mongoose.model("Todos", todoSchema);

module.exports = {
  Todos,
};
