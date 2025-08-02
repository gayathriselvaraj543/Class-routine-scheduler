// app/schedule/page.js
import ScheduleForm from "../components/ScheduleForm";
import ScheduleTable from "../components/ScheduleTable";

export default function SchedulePage() {
  return (
    <main>
      <h1>📅 Class Routine Scheduler</h1>
      <ScheduleForm />
      <hr />
      <ScheduleTable />
    </main>
  );
}
