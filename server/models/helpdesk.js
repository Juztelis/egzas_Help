import mongoose from "mongoose";

const helpDesk = new mongoose.Schema({
  question: {
    type: String,
    required: [true],
  },
  state: {
    type: String,
    required: [true],
  }
});

const helpingDesk = mongoose.model("complaint", helpDesk);

export default helpingDesk;
