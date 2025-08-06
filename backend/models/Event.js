import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  createdBy: String,
  registeredUsers: [String]
});

export default mongoose.model("Event", eventSchema);
