// app/api/schedule/route.js
import { connectDB } from "@/app/lib/db";
import { Schedule } from "@/app/models/Schedule";

// GET all schedules
export async function GET() {
  await connectDB();
  const schedules = await Schedule.find();
  return Response.json(schedules);
}

// POST a new schedule
export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const newSchedule = new Schedule(data);
  await newSchedule.save();
  return Response.json({ message: "Schedule created!" });
}

// DELETE a schedule
export async function DELETE(req) {
  await connectDB();
  const { id } = await req.json();

  try {
    await Schedule.findByIdAndDelete(id);
    return Response.json({ message: "Deleted successfully" });
  } catch (err) {
    return Response.json({ error: "Deletion failed" }, { status: 500 });
  }
}

// ✅ PATCH (Edit) a schedule
export async function PATCH(req) {
  await connectDB();

  try {
    const { id, updatedData } = await req.json();
    const updated = await Schedule.findByIdAndUpdate(id, updatedData, { new: true });

    if (!updated) {
      return Response.json({ error: "Schedule not found" }, { status: 404 });
    }

    return Response.json({ message: "Updated successfully", updated });
  } catch (err) {
    return Response.json({ error: "Update failed" }, { status: 500 });
  }
}
