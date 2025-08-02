import jwt from "jsonwebtoken";

const SECRET = "your_secret_key"; // 🔐 use .env in real apps

export function createToken(user) {
  return jwt.sign({ userId: user._id }, SECRET, { expiresIn: "1h" });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}