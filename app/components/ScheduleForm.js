"use client";
import { useEffect, useState } from "react";

export default function ScheduleForm({ selected, onSave }) {
  const [form, setForm] = useState({
    day: "",
    subject: "",
    teacher: "",
    startTime: "",
    endTime: "",
    room: "",
  });

  useEffect(() => {
    if (selected) {
      setForm(selected);
    }
  }, [selected]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const method = selected ? "PATCH" : "POST";
    const url = "/api/schedule";
    const body = selected
      ? { id: selected._id, updatedData: form }
      : form;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      setForm({
        day: "",
        subject: "",
        teacher: "",
        startTime: "",
        endTime: "",
        room: "",
      });
      onSave(); // Notify parent to refresh
    } else {
      alert("❌ Submission failed");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="day" value={form.day} onChange={handleChange} placeholder="Day" required />
      <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" required />
      <input type="text" name="teacher" value={form.teacher} onChange={handleChange} placeholder="Teacher" required />
      <input type="time" name="startTime" value={form.startTime} onChange={handleChange} required />
      <input type="time" name="endTime" value={form.endTime} onChange={handleChange} required />
      <input type="text" name="room" value={form.room} onChange={handleChange} placeholder="Room" required />
      <button type="submit">{selected ? "Update" : "Add"} Schedule</button>
    </form>
  );
}
