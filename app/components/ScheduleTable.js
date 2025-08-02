"use client";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import styles from "./ScheduleTable.module.css";

export default function ScheduleTable() {
  const [schedules, setSchedules] = useState([]);
  const [selectedDay, setSelectedDay] = useState("All");

  const [formData, setFormData] = useState({
    day: "",
    subject: "",
    teacher: "",
    startTime: "",
    endTime: "",
    room: "",
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/schedule");
      const data = await res.json();
      setSchedules(data);
    }
    fetchData();
  }, []);

  const days = ["All", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const filteredSchedules =
    selectedDay === "All"
      ? schedules
      : schedules.filter((s) => s.day.toLowerCase() === selectedDay.toLowerCase());

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      const newSchedule = await res.json();
      setSchedules((prev) => [...prev, newSchedule]);
      setFormData({ day: "", subject: "", teacher: "", startTime: "", endTime: "", room: "" });
    } else {
      alert("❌ Failed to add schedule");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = confirm("Are you sure?");
    if (!confirmed) return;

    const res = await fetch("/api/schedule", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      setSchedules((prev) => prev.filter((item) => item._id !== id));
    } else {
      alert("❌ Delete failed");
    }
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Class Routine", 14, 10);
    autoTable(doc, {
      startY: 20,
      head: [["Day", "Subject", "Teacher", "Start", "End", "Room"]],
      body: filteredSchedules.map((s) => [
        s.day, s.subject, s.teacher, s.startTime, s.endTime, s.room,
      ]),
    });
    doc.save("class_schedule.pdf");
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredSchedules);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Schedule");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(data, "class_schedule.xlsx");
  };

  const printSchedule = () => {
    const printWindow = window.open("", "", "width=800,height=600");
    const content = `
  <html>
    <head><title>Class Routine</title></head>
    <body style="font-family: Arial; padding: 20px;">
      <h2 style="text-align: center;">Class Routine</h2>
      <table border="1" cellspacing="0" cellpadding="10" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>Day</th><th>Subject</th><th>Teacher</th><th>Start</th><th>End</th><th>Room</th>
          </tr>
        </thead>
        <tbody>
          ${filteredSchedules.map(s => `
            <tr>
              <td>${s.day}</td>
              <td>${s.subject}</td>
              <td>${s.teacher}</td>
              <td>${s.startTime}</td>
              <td>${s.endTime}</td>
              <td>${s.room}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </body>
  </html>
`;
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Class Routine</h2>

      {/* 🔽 Add Schedule Form */}
      <form onSubmit={handleSubmit} className={styles.formContainer}>
        <select
          value={formData.day}
          onChange={(e) => setFormData({ ...formData, day: e.target.value })}
          required
        >
          <option value="">Select Day</option>
          {days.slice(1).map((day) => (
            <option key={day} value={day}>{day}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Teacher"
          value={formData.teacher}
          onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Start Time (e.g., 9:00 AM)"
          value={formData.startTime}
          onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="End Time (e.g., 10:00 AM)"
          value={formData.endTime}
          onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Room"
          value={formData.room}
          onChange={(e) => setFormData({ ...formData, room: e.target.value })}
          required
        />
        <button type="submit" className={styles.submitButton}>➕ Add Schedule</button>
      </form>

      {/* 🔽 Controls */}
      <div className={styles.controls}>
        <label htmlFor="day-filter">Filter by Day: </label>
        <select
          id="day-filter"
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          className={styles.select}
        >
          {days.map((day) => (
            <option key={day} value={day}>{day}</option>
          ))}
        </select>

        <button onClick={exportPDF} className={styles.button}>📄 Export PDF</button>
        <button onClick={exportExcel} className={styles.button}>📊 Export Excel</button>
        <button onClick={printSchedule} className={styles.button}>🖨️ Print</button>
      </div>

      {/* 🔽 Schedule Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Day</th><th>Subject</th><th>Teacher</th>
            <th>Start</th><th>End</th><th>Room</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredSchedules.map((item, idx) => (
            <tr key={item._id || `${item.day}-${item.subject}-${item.startTime}-${idx}`}>
              <td>{item.day}</td>
              <td>{item.subject}</td>
              <td>{item.teacher}</td>
              <td>{item.startTime}</td>
              <td>{item.endTime}</td>
              <td>{item.room}</td>
              <td>
                <button onClick={() => handleDelete(item._id)} className={styles.deleteButton}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}