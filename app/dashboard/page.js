"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ScheduleTable from "../components/ScheduleTable";
import styles from "../components/ScheduleTable.module.css"; // <-- Add this line

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
  }, []);

  return (
    <div>
      <h1>📅 Your Schedule</h1>
      <button
        className={styles.logoutButton}
        onClick={() => {
          localStorage.removeItem("token");
          router.push("/");
        }}
      >
        Logout
      </button>
      <ScheduleTable />
    </div>
  );
}