// models/Schedule.js
import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  day: { type: String, required: true },           // Monday, Tuesday...
  subject: { type: String, required: true },       // Maths, English...
  teacher: { type: String, required: true },       // Mr. Kumar
  startTime: { type: String, required: true },     // 09:00
  endTime: { type: String, required: true },       // 10:00
  room: { type: String },                          // Optional
});

export const Schedule = mongoose.models.Schedule || mongoose.model("Schedule", scheduleSchema);
