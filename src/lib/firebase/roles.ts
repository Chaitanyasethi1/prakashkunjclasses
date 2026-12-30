import { doc, getDoc } from "firebase/firestore";
import { getFirebaseDb } from "./client";

export type UserRole = "admin" | "teacher" | "student";

export type UserProfile = {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  status: "active" | "deactivated" | "pending";
  studentId?: string;
};

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const db = getFirebaseDb();
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const data = snap.data();
  const role = data.role;
  if (role !== "admin" && role !== "teacher" && role !== "student") return null;
  return {
    uid,
    email: String(data.email ?? ""),
    name: String(data.name ?? ""),
    role,
    status: (data.status as UserProfile["status"]) ?? "pending",
    studentId: data.studentId ? String(data.studentId) : undefined,
  };
}

export function routeForRole(role: UserRole): string {
  if (role === "admin") return "/admin";
  if (role === "teacher") return "/teacher";
  return "/student";
}
