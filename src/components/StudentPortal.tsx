"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut, updatePassword } from "firebase/auth";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { BookOpen, CalendarCheck, KeyRound, LogOut, Video } from "lucide-react";
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { fetchUserProfile, type UserProfile } from "@/lib/firebase/roles";

export function StudentPortal() {
  const [state, setState] = useState<"loading" | "denied" | "ready">("loading");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [studentClass, setStudentClass] = useState<string>("");
  const [attendance, setAttendance] = useState<{ id: string; date: string; status: string }[]>([]);
  const [homework, setHomework] = useState<{ id: string; title: string; className: string; dueDate: string; notes: string }[]>([]);
  const [lives, setLives] = useState<{ id: string; topic: string; className: string; meetUrl: string; startTime: string }[]>([]);
  const [newPw, setNewPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setState("denied");
      return;
    }
    const unsub = onAuthStateChanged(getFirebaseAuth(), async (user) => {
      if (!user) {
        setState("denied");
        return;
      }
      const p = await fetchUserProfile(user.uid).catch(() => null);
      if (!p || p.status !== "active") {
        setState("denied");
        return;
      }
      setProfile(p);
      setState("ready");

      try {
        const db = getFirebaseDb();
        const stuSnap = await getDocs(
          query(collection(db, "students"), where("authUid", "==", user.uid))
        );
        const myClass = stuSnap.docs[0]?.data()?.className ?? "";
        setStudentClass(myClass);

        const [attSnap, hwSnap, lvSnap] = await Promise.all([
          getDocs(query(collection(db, "attendance"), where("studentAuthUid", "==", user.uid))),
          getDocs(query(collection(db, "homework"), orderBy("createdAt", "desc"))),
          getDocs(query(collection(db, "live_sessions"), orderBy("createdAt", "desc"))),
        ]);

        setAttendance(
          attSnap.docs.map((d) => ({
            id: d.id,
            date: String(d.data().date ?? ""),
            status: String(d.data().status ?? ""),
          }))
        );
        setHomework(
          hwSnap.docs
            .map((d) => ({
              id: d.id,
              title: String(d.data().title ?? ""),
              className: String(d.data().className ?? ""),
              dueDate: String(d.data().dueDate ?? ""),
              notes: String(d.data().notes ?? ""),
            }))
            .filter((h) => !myClass || h.className === myClass)
        );
        setLives(
          lvSnap.docs
            .map((d) => ({
              id: d.id,
              topic: String(d.data().topic ?? ""),
              className: String(d.data().className ?? ""),
              meetUrl: String(d.data().meetUrl ?? ""),
              startTime: String(d.data().startTime ?? ""),
            }))
            .filter((l) => !myClass || l.className === myClass)
        );
      } catch {
        // silent fallback if rules deny
      }
    });
    return () => unsub();
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg("");
    if (newPw.length < 6) {
      setPwMsg("Password must be at least 6 characters.");
      return;
    }
    const user = getFirebaseAuth().currentUser;
    if (!user) return;
    try {
      await updatePassword(user, newPw);
      setNewPw("");
      setPwMsg("Password updated successfully!");
    } catch {
      setPwMsg("For security, please sign out and sign back in before changing your password.");
    }
  };

  if (state === "loading") {
    return <div className="min-h-[65vh] bg-[#F4F7FC] py-20 text-center text-sm">Loading Student Portal…</div>;
  }

  if (state === "denied") {
    return (
      <div className="min-h-[65vh] bg-[#F4F7FC] py-16 px-4">
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="font-display text-2xl font-bold text-ink">Student Sign In Required</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in with your approved email or offline Student ID.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link href="/login" className="rounded-lg bg-marigold px-4 py-2 text-xs font-bold text-ink">
              Email Login
            </Link>
            <Link href="/offline-portal" className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-ink">
              Student ID Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#F4F7FC] pb-16">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
              Student Portal {profile?.studentId ? `· ${profile.studentId}` : ""}
            </p>
            <h1 className="font-display text-2xl font-bold text-ink">
              {profile?.name || "Student"} {studentClass ? `(${studentClass})` : ""}
            </h1>
          </div>
          <button onClick={() => signOut(getFirebaseAuth())} type="button" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3 text-xs font-bold text-white">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-5 px-4 pt-6 md:grid-cols-2">
        {/* Live Class */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Video className="h-5 w-5 text-brand-blue" /> Live Classes
          </h2>
          <div className="mt-3 space-y-2.5 text-xs">
            {lives.length === 0 ? (
              <p className="text-slate-500">No live class link posted right now.</p>
            ) : (
              lives.map((l) => (
                <div key={l.id} className="rounded-xl border border-sky-200 bg-sky-50 p-3">
                  <p className="font-bold text-ink">{l.topic}</p>
                  <p className="text-slate-600">{l.startTime}</p>
                  <a href={l.meetUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex h-8 items-center rounded bg-brand-blue px-3 text-xs font-bold text-white">
                    Join Class
                  </a>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Attendance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <CalendarCheck className="h-5 w-5 text-chalkboard" /> Recent Attendance
          </h2>
          <div className="mt-3 space-y-1.5 text-xs">
            {attendance.length === 0 ? (
              <p className="text-slate-500">No attendance marked yet.</p>
            ) : (
              attendance.slice(0, 10).map((a) => (
                <div key={a.id} className="flex justify-between rounded bg-slate-50 px-3 py-2">
                  <span className="font-mono">{a.date}</span>
                  <span className="font-bold text-ink">{a.status}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Homework */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <BookOpen className="h-5 w-5 text-red-pen" /> Homework
          </h2>
          <div className="mt-3 space-y-2 text-xs">
            {homework.length === 0 ? (
              <p className="text-slate-500">No homework posted for your class yet.</p>
            ) : (
              homework.map((h) => (
                <div key={h.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <p className="font-bold text-ink">{h.title}</p>
                  <p className="text-slate-600">{h.notes}</p>
                  <p className="mt-1 text-slate-400">Due: {h.dueDate}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Change Password */}
        <form onSubmit={handlePasswordChange} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <KeyRound className="h-5 w-5 text-ink" /> Update Password
          </h2>
          <input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder="New password (6+ chars)" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
          <button type="submit" className="h-9 rounded-lg bg-ink px-4 text-xs font-bold text-white">Change Password</button>
          {pwMsg && <p className="text-xs font-semibold text-brand-blue">{pwMsg}</p>}
        </form>
      </div>
    </div>
  );
}
