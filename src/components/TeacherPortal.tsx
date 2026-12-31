"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { BookOpen, Check, LogOut, Megaphone, Plus, Video } from "lucide-react";
import {
  generateTempPassword,
  getFirebaseAuth,
  getFirebaseDb,
  isFirebaseConfigured,
  provisionAuthUserWithoutLogout,
} from "@/lib/firebase/client";
import { fetchUserProfile, type UserProfile } from "@/lib/firebase/roles";

type StudentRow = {
  id: string;
  studentId: string;
  authUid?: string;
  name: string;
  className: string;
  mode: string;
  parentPhone?: string;
};

type HomeworkRow = {
  id: string;
  title: string;
  className: string;
  dueDate: string;
  notes: string;
};

type LiveRow = {
  id: string;
  className: string;
  topic: string;
  meetUrl: string;
  startTime: string;
};

export function TeacherPortal() {
  const [authState, setAuthState] = useState<"loading" | "denied" | "ready">("loading");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [tab, setTab] = useState<"attendance" | "homework" | "live" | "offline">("attendance");

  const [students, setStudents] = useState<StudentRow[]>([]);
  const [homework, setHomework] = useState<HomeworkRow[]>([]);
  const [lives, setLives] = useState<LiveRow[]>([]);
  const [attDate, setAttDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [marks, setMarks] = useState<Record<string, "Present" | "Absent" | "Late">>({});
  const [toast, setToast] = useState("");
  const [err, setErr] = useState("");

  // Homework form
  const [hwTitle, setHwTitle] = useState("");
  const [hwClass, setHwClass] = useState("Class X");
  const [hwDue, setHwDue] = useState(() => new Date().toISOString().slice(0, 10));
  const [hwNotes, setHwNotes] = useState("");

  // Live class form
  const [lvClass, setLvClass] = useState("Class X");
  const [lvTopic, setLvTopic] = useState("");
  const [lvUrl, setLvUrl] = useState("");
  const [lvTime, setLvTime] = useState("");

  // Offline student quick add
  const [stName, setStName] = useState("");
  const [stClass, setStClass] = useState("Class X");
  const [stPhone, setStPhone] = useState("");
  const [createdSlip, setCreatedSlip] = useState<{ id: string; pass: string } | null>(null);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 3500);
  };

  const loadData = useCallback(async () => {
    try {
      const db = getFirebaseDb();
      const [stuSnap, hwSnap, lvSnap] = await Promise.all([
        getDocs(collection(db, "students")),
        getDocs(query(collection(db, "homework"), orderBy("createdAt", "desc"))),
        getDocs(query(collection(db, "live_sessions"), orderBy("createdAt", "desc"))),
      ]);
      const stuList = stuSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentRow, "id">) }));
      setStudents(stuList);
      setHomework(hwSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<HomeworkRow, "id">) })));
      setLives(lvSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<LiveRow, "id">) })));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not load classes.");
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setAuthState("denied");
      return;
    }
    const unsub = onAuthStateChanged(getFirebaseAuth(), async (user) => {
      if (!user) {
        setAuthState("denied");
        return;
      }
      const p = await fetchUserProfile(user.uid).catch(() => null);
      if (!p || p.status !== "active" || (p.role !== "teacher" && p.role !== "admin")) {
        setAuthState("denied");
        return;
      }
      setProfile(p);
      setAuthState("ready");
      await loadData();
    });
    return () => unsub();
  }, [loadData]);

  const markAllPresent = () => {
    const next: Record<string, "Present" | "Absent" | "Late"> = {};
    for (const s of students) next[s.id] = "Present";
    setMarks(next);
  };

  const saveAttendance = async () => {
    setErr("");
    try {
      const db = getFirebaseDb();
      await Promise.all(
        students.map((s) =>
          setDoc(doc(db, "attendance", `${attDate}_${s.id}`), {
            date: attDate,
            studentId: s.id,
            studentAuthUid: s.authUid ?? "",
            studentName: s.name,
            className: s.className,
            status: marks[s.id] ?? "Present",
            markedBy: profile?.uid ?? "",
            updatedAt: new Date().toISOString(),
          })
        )
      );
      flash(`Attendance saved for ${attDate}!`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Attendance save failed.");
    }
  };

  const postHomework = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(getFirebaseDb(), "homework"), {
        title: hwTitle.trim(),
        className: hwClass,
        dueDate: hwDue,
        notes: hwNotes.trim(),
        postedBy: profile?.name ?? "Teacher",
        createdAt: new Date().toISOString(),
      });
      setHwTitle("");
      setHwNotes("");
      flash("Homework posted!");
      await loadData();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not post homework.");
    }
  };

  const postLiveSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(getFirebaseDb(), "live_sessions"), {
        className: lvClass,
        topic: lvTopic.trim(),
        meetUrl: lvUrl.trim(),
        startTime: lvTime.trim(),
        postedBy: profile?.name ?? "Teacher",
        createdAt: new Date().toISOString(),
      });
      setLvTopic("");
      setLvUrl("");
      setLvTime("");
      flash("Live class link saved!");
      await loadData();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not save live session.");
    }
  };

  const addOfflineStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    try {
      const studentId = `PK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const pass = generateTempPassword("PkS");
      const email = `${studentId.toLowerCase()}@offline.prakashkunj.local`;
      const authUser = await provisionAuthUserWithoutLogout(email, pass);
      const db = getFirebaseDb();
      await setDoc(doc(db, "students", studentId), {
        studentId,
        authUid: authUser.uid,
        loginEmail: email,
        name: stName.trim(),
        className: stClass,
        mode: "offline",
        parentPhone: stPhone.trim(),
        status: "active",
        createdAt: new Date().toISOString(),
      });
      setCreatedSlip({ id: studentId, pass });
      setStName("");
      setStPhone("");
      flash(`Created offline Student ID ${studentId}`);
      await loadData();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not add offline student.");
    }
  };

  if (authState === "loading") {
    return <div className="min-h-[65vh] bg-[#EEF4F1] py-20 text-center text-sm">Loading Teacher Portal…</div>;
  }

  if (authState === "denied") {
    return (
      <div className="min-h-[65vh] bg-[#EEF4F1] py-16 px-4">
        <div className="mx-auto max-w-md rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
          <h1 className="font-display text-2xl font-bold text-ink">Teacher Sign In Required</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in with your faculty email to take attendance, post homework, or share live class links.</p>
          <Link href="/teacher/login" className="mt-5 inline-flex h-10 items-center rounded-lg bg-chalkboard px-5 text-sm font-bold text-white">
            Go to Teacher Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#EEF4F1] pb-16">
      <div className="border-b border-emerald-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-chalkboard">Faculty Workspace</p>
            <h1 className="font-display text-2xl font-bold text-ink">{profile?.name || "Teacher"}</h1>
          </div>
          <button onClick={() => signOut(getFirebaseAuth())} type="button" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3 text-xs font-bold text-white">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {[
            { id: "attendance", label: "Attendance", icon: Check },
            { id: "homework", label: "Homework", icon: BookOpen },
            { id: "live", label: "Live Classes", icon: Video },
            { id: "offline", label: "Add Student", icon: Plus },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as typeof tab)}
                className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-xs font-bold sm:text-sm ${
                  tab === t.id ? "border-chalkboard text-chalkboard" : "border-transparent text-slate-600"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-6 space-y-4">
        {toast && <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm font-semibold text-emerald-900">{toast}</div>}
        {err && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">{err}</div>}

        {tab === "attendance" && (
          <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <input type="date" value={attDate} onChange={(e) => setAttDate(e.target.value)} className="h-9 rounded-lg border border-slate-300 px-3 text-xs font-semibold" />
                <button type="button" onClick={markAllPresent} className="h-9 rounded-lg border border-emerald-300 bg-emerald-50 px-3 text-xs font-bold text-chalkboard">
                  Mark All Present
                </button>
              </div>
              <button type="button" onClick={saveAttendance} disabled={students.length === 0} className="h-9 rounded-lg bg-chalkboard px-4 text-xs font-bold text-white disabled:opacity-40">
                Save Attendance
              </button>
            </div>
            {students.length === 0 ? (
              <p className="text-sm text-slate-500">No students enrolled yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {students.map((s) => {
                  const val = marks[s.id] ?? "Present";
                  return (
                    <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <div>
                        <p className="font-bold text-sm text-ink">{s.name}</p>
                        <p className="text-xs text-slate-500">{s.studentId} · {s.className}</p>
                      </div>
                      <div className="flex gap-1.5">
                        {(["Present", "Absent", "Late"] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setMarks((m) => ({ ...m, [s.id]: st }))}
                            className={`h-8 rounded px-3 text-xs font-bold border ${
                              val === st
                                ? st === "Absent"
                                  ? "bg-red-pen border-red-pen text-white"
                                  : st === "Late"
                                    ? "bg-marigold border-marigold text-ink"
                                    : "bg-chalkboard border-chalkboard text-white"
                                : "bg-white border-slate-300 text-slate-600"
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {tab === "homework" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <form onSubmit={postHomework} className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
              <h2 className="font-display text-lg font-bold text-ink">Post Homework</h2>
              <input required value={hwTitle} onChange={(e) => setHwTitle(e.target.value)} placeholder="Title (e.g. Ch 4 Quadratic Ex 4.2)" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
              <div className="grid gap-3 sm:grid-cols-2">
                <select value={hwClass} onChange={(e) => setHwClass(e.target.value)} className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm">
                  {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map((c) => <option key={c}>{c}</option>)}
                </select>
                <input type="date" value={hwDue} onChange={(e) => setHwDue(e.target.value)} className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
              </div>
              <textarea rows={3} value={hwNotes} onChange={(e) => setHwNotes(e.target.value)} placeholder="Questions / instructions" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
              <button type="submit" className="h-10 rounded-lg bg-chalkboard px-5 text-xs font-bold text-white">Post Homework</button>
            </form>
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm space-y-2">
              <h3 className="font-display text-base font-bold text-ink">Recent Homework ({homework.length})</h3>
              {homework.map((h) => (
                <div key={h.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs">
                  <p className="font-bold text-ink">{h.title} · {h.className}</p>
                  <p className="text-slate-600">{h.notes}</p>
                  <p className="mt-1 text-slate-400">Due: {h.dueDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "live" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <form onSubmit={postLiveSession} className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
              <h2 className="font-display text-lg font-bold text-ink">Share Live Class Link (Meet / Zoom)</h2>
              <input required value={lvTopic} onChange={(e) => setLvTopic(e.target.value)} placeholder="Topic (e.g. Triangles Revision)" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
              <div className="grid gap-3 sm:grid-cols-2">
                <select value={lvClass} onChange={(e) => setLvClass(e.target.value)} className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm">
                  {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map((c) => <option key={c}>{c}</option>)}
                </select>
                <input required value={lvTime} onChange={(e) => setLvTime(e.target.value)} placeholder="Time (e.g. Today 6:00 PM)" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
              </div>
              <input required type="url" value={lvUrl} onChange={(e) => setLvUrl(e.target.value)} placeholder="https://meet.google.com/..." className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
              <button type="submit" className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-brand-blue px-5 text-xs font-bold text-white">
                <Megaphone className="h-3.5 w-3.5" /> Publish Link to Students
              </button>
            </form>
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm space-y-2">
              <h3 className="font-display text-base font-bold text-ink">Active Links ({lives.length})</h3>
              {lives.map((l) => (
                <div key={l.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs">
                  <p className="font-bold text-ink">{l.topic} · {l.className}</p>
                  <p className="text-slate-600">{l.startTime}</p>
                  <a href={l.meetUrl} target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">{l.meetUrl}</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "offline" && (
          <div className="max-w-lg rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm space-y-3">
            <h2 className="font-display text-lg font-bold text-ink">Add Offline Student</h2>
            <p className="text-xs text-slate-500">Note: To assign full login role mapping in <code className="font-mono">users/</code>, Admin approves logins inside <code className="font-mono">/admin</code>.</p>
            <form onSubmit={addOfflineStudent} className="space-y-3">
              <input required value={stName} onChange={(e) => setStName(e.target.value)} placeholder="Student Full Name" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
              <select value={stClass} onChange={(e) => setStClass(e.target.value)} className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm">
                {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map((c) => <option key={c}>{c}</option>)}
              </select>
              <input value={stPhone} onChange={(e) => setStPhone(e.target.value)} placeholder="Parent Phone" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
              <button type="submit" className="h-10 rounded-lg bg-ink px-5 text-xs font-bold text-white">Generate Student ID Slip</button>
            </form>
            {createdSlip && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 font-mono text-xs">
                <p>Student ID: <strong>{createdSlip.id}</strong></p>
                <p>Temp Password: <strong>{createdSlip.pass}</strong></p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
