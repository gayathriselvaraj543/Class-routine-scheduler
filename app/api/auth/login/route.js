import { connectDB } from "@/app/lib/db";
import { User } from "@/app/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // ✅ Auth success (you can add JWT or session later)
    return Response.json({ message: "Login successful", user });
  } catch (err) {
    console.error("❌ Login Error:", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
