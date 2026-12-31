"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  CheckCircle2,
  ClipboardCheck,
  Download,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Settings,
  ShieldAlert,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react";
import { ADMISSION_TEST_CONFIG, type AdmissionTestConfig } from "@/config/addon";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { fetchUserProfile, type UserProfile } from "@/lib/firebase/roles";

type TabId = "overview" | "registrations" | "bookings" | "enquiries" | "settings";

type RegistrationDoc = {
  id: string;
  refCode: string;
  studentName: string;
  dob: string;
  className: string;
  subjects: string[];
  school: string;
  mode: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  address: string;
  status: string;
  createdAt: string;
  assignedStudentId?: string;
};

type TestBookingDoc = {
  id: string;
  refCode: string;
  fullName: string;
  phone: string;
  classGroup: string;
  mode: string;
  pincode: string;
  testDate?: string;
  status: string;
  createdAt: string;
};

type EnquiryDoc = {
  id: string;
  refCode: string;
  name: string;
  phone: string;
  email?: string;
  className: string;
  subject: string;
  message: string;
  status: string;
  followUpDate?: string;
  adminNote?: string;
  createdAt: string;
};

type StudentDoc = {
  id: string;
  studentId: string;
  name: string;
  className: string;
  mode: string;
  parentPhone: string;
  status: string;
};

function formatDateIST(iso: string): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso.slice(0, 16);
  }
}

function escapeCsvCell(val: unknown): string {
  const s = String(val ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function AdminDashboard() {
  const [authState, setAuthState] = useState<
    "loading" | "signed_out" | "not_admin" | "ready"
  >("loading");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [currentUid, setCurrentUid] = useState("");
  const [currentEmail, setCurrentEmail] = useState("");
  const [tab, setTab] = useState<TabId>("overview");

  const [registrations, setRegistrations] = useState<RegistrationDoc[]>([]);
  const [bookings, setBookings] = useState<TestBookingDoc[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryDoc[]>([]);
  const [students, setStudents] = useState<StudentDoc[]>([]);
  const [fetching, setFetching] = useState(false);
  const [toast, setToast] = useState("");
  const [errMsg, setErrMsg] = useState("");

  // Filters
  const [bookingClassFilter, setBookingClassFilter] = useState("ALL");
  const [bookingModeFilter, setBookingModeFilter] = useState("ALL");

  // Settings editor (Admission Test)
  const [testEnabled, setTestEnabled] = useState(ADMISSION_TEST_CONFIG.enabled);
  const [originalPrice, setOriginalPrice] = useState(ADMISSION_TEST_CONFIG.originalPrice);
  const [finalPrice, setFinalPrice] = useState(ADMISSION_TEST_CONFIG.finalPrice);
  const [testDatesText, setTestDatesText] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const loadAll = useCallback(async () => {
    setFetching(true);
    setErrMsg("");
    try {
      const db = getFirebaseDb();
      const [regSnap, bookSnap, enqSnap, stuSnap, setSnap] = await Promise.all([
        getDocs(query(collection(db, "registrations"), orderBy("createdAt", "desc"))),
        getDocs(query(collection(db, "test_bookings"), orderBy("createdAt", "desc"))),
        getDocs(query(collection(db, "enquiries"), orderBy("createdAt", "desc"))),
        getDocs(collection(db, "students")),
        getDoc(doc(db, "settings", "admission_test")),
      ]);

      setRegistrations(
        regSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RegistrationDoc, "id">) }))
      );
      setBookings(
        bookSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestBookingDoc, "id">) }))
      );
      setEnquiries(
        enqSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryDoc, "id">) }))
      );
      setStudents(
        stuSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentDoc, "id">) }))
      );

      if (setSnap.exists()) {
        const s = setSnap.data() as Partial<AdmissionTestConfig>;
        if (typeof s.enabled === "boolean") setTestEnabled(s.enabled);
        if (s.originalPrice) setOriginalPrice(s.originalPrice);
        if (s.finalPrice) setFinalPrice(s.finalPrice);
        if (Array.isArray(s.testDates)) setTestDatesText(s.testDates.join("\n"));
      }
    } catch (e) {
      setErrMsg(
        e instanceof Error
          ? e.message
          : "Could not load records. Verify Firestore rules allow admin reads."
      );
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setAuthState("signed_out");
      return;
    }
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAuthState("signed_out");
        return;
      }
      setCurrentUid(user.uid);
      setCurrentEmail(user.email ?? "");
      try {
        const p = await fetchUserProfile(user.uid);
        if (!p || p.role !== "admin" || p.status !== "active") {
          setProfile(p);
          setAuthState("not_admin");
          return;
        }
        setProfile(p);
        setAuthState("ready");
        await loadAll();
      } catch {
        setAuthState("not_admin");
      }
    });
    return () => unsub();
  }, [loadAll]);

  const handleApproveRegistration = async (reg: RegistrationDoc) => {
    try {
      const db = getFirebaseDb();
      const studentId = `PK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      await updateDoc(doc(db, "registrations", reg.id), {
        status: "active",
        assignedStudentId: studentId,
        approvedAt: new Date().toISOString(),
        approvedBy: currentUid,
      });
      await setDoc(doc(db, "students", studentId), {
        studentId,
        name: reg.studentName,
        dob: reg.dob,
        className: reg.className,
        subjects: reg.subjects ?? [],
        school: reg.school,
        mode: reg.mode,
        parentName: reg.parentName,
        parentPhone: reg.parentPhone,
        parentEmail: reg.parentEmail ?? "",
        address: reg.address,
        status: "active",
        sourceRefCode: reg.refCode,
        createdAt: new Date().toISOString(),
      });
      await addDoc(collection(db, "audit_logs"), {
        action: "approve_registration",
        targetId: reg.refCode,
        studentId,
        actorUid: currentUid,
        createdAt: new Date().toISOString(),
      });
      flash(`Approved ${reg.studentName} → Student ID ${studentId}`);
      await loadAll();
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Approval failed");
    }
  };

  const handleRejectRegistration = async (reg: RegistrationDoc) => {
    try {
      const db = getFirebaseDb();
      await updateDoc(doc(db, "registrations", reg.id), {
        status: "rejected",
        updatedAt: new Date().toISOString(),
      });
      flash(`Marked ${reg.refCode} as rejected.`);
      await loadAll();
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Update failed");
    }
  };

  const handleUpdateBookingStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(getFirebaseDb(), "test_bookings", id), { status });
      flash(`Booking updated → ${status}`);
      await loadAll();
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Update failed");
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(getFirebaseDb(), "enquiries", id), { status });
      flash(`Enquiry updated → ${status}`);
      await loadAll();
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Update failed");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setErrMsg("");
    try {
      const dates = testDatesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      await setDoc(
        doc(getFirebaseDb(), "settings", "admission_test"),
        {
          enabled: testEnabled,
          originalPrice: originalPrice.trim() || "₹299",
          finalPrice: finalPrice.trim() || "₹0 (FREE)",
          testDates: dates,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUid,
        },
        { merge: true }
      );
      flash("Admission Test settings saved! Home page updates live.");
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not save settings");
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (bookingClassFilter !== "ALL" && b.classGroup !== bookingClassFilter) return false;
      if (bookingModeFilter !== "ALL" && b.mode !== bookingModeFilter) return false;
      return true;
    });
  }, [bookings, bookingClassFilter, bookingModeFilter]);

  const exportBookingsCsv = () => {
    const header = [
      "Booking No",
      "Student Name",
      "Mobile",
      "Class Group",
      "Mode",
      "Pincode",
      "Test Date",
      "Status",
      "Created At",
    ];
    const rows = filteredBookings.map((b) => [
      b.refCode,
      b.fullName,
      b.phone,
      b.classGroup,
      b.mode,
      b.pincode,
      b.testDate ?? "",
      b.status,
      b.createdAt,
    ]);
    const csv = [header, ...rows].map((r) => r.map(escapeCsvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prakash-kunj-test-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ---------------- AUTH GATES ----------------
  if (authState === "loading") {
    return (
      <div className="min-h-[70vh] bg-[#F4F7FC] py-20 text-center text-sm text-slate-600">
        Checking admin session…
      </div>
    );
  }

  if (authState === "signed_out") {
    return (
      <div className="min-h-[70vh] bg-[#F4F7FC] py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto h-10 w-10 text-brand-blue" />
          <h1 className="mt-3 font-display text-2xl font-bold text-ink">Admin Sign In Required</h1>
          <p className="mt-2 text-sm text-slate-600">
            Please sign in with an authorized Admin account to view registrations, test bookings,
            and enquiries.
          </p>
          <Link
            href="/admin/login"
            className="mt-5 inline-flex h-10 items-center rounded-lg bg-ink px-5 text-sm font-bold text-white hover:bg-brand-blue"
          >
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  if (authState === "not_admin") {
    return (
      <div className="min-h-[70vh] bg-[#F4F7FC] py-16 px-4">
        <div className="mx-auto max-w-lg rounded-2xl border border-amber-200 bg-white p-7 shadow-sm">
          <h1 className="font-display text-2xl font-bold text-ink">Admin Role Required</h1>
          <p className="mt-2 text-sm text-slate-600">
            You are signed in as <strong>{currentEmail}</strong>, which does not currently have an
            active <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">admin</code>{" "}
            profile in Firestore.
          </p>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
            <p className="font-bold text-ink">One-time Firebase Console setup (60 seconds):</p>
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>Open Firebase Console → Firestore Database → Start collection <code className="font-mono">users</code>.</li>
              <li>Document ID: <code className="break-all font-mono font-bold text-ink">{currentUid}</code></li>
              <li>
                Add fields: <code className="font-mono">role: &quot;admin&quot;</code>,{" "}
                <code className="font-mono">status: &quot;active&quot;</code>,{" "}
                <code className="font-mono">name: &quot;Pankaj Kumar&quot;</code>,{" "}
                <code className="font-mono">email: &quot;{currentEmail}&quot;</code>.
              </li>
              <li>Make sure the latest <code className="font-mono">firestore.rules</code> are published.</li>
            </ol>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-10 items-center rounded-lg bg-marigold px-4 text-sm font-bold text-ink"
            >
              I&apos;ve added it — Refresh
            </button>
            <button
              type="button"
              onClick={() => signOut(getFirebaseAuth())}
              className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-ink"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- ADMIN DASHBOARD ----------------
  const pendingRegCount = registrations.filter((r) => r.status === "pending").length;
  const newEnqCount = enquiries.filter((e) => e.status === "New").length;

  const tabs: { id: TabId; label: string; count?: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: Users },
    { id: "registrations", label: "Registrations", count: pendingRegCount, icon: UserPlus },
    { id: "bookings", label: "Test Bookings", count: bookings.length, icon: ClipboardCheck },
    { id: "enquiries", label: "Enquiries", count: newEnqCount, icon: Mail },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-[82vh] bg-[#F4F7FC] pb-16">
      {/* Top Admin Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
              Admin Dashboard · {SITE_CONFIG.name}
            </p>
            <h1 className="font-display text-2xl font-bold text-ink">
              Welcome, {profile?.name || "Pankaj Kumar"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadAll}
              disabled={fetching}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${fetching ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => signOut(getFirebaseAuth())}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3 text-xs font-bold text-white hover:bg-red-pen"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "border-brand-blue text-brand-blue"
                    : "border-transparent text-slate-600 hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
                {typeof t.count === "number" && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? "bg-brand-blue text-white" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900">
            {toast}
          </div>
        )}
        {errMsg && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-800">
            {errMsg}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Pending Registrations", value: pendingRegCount, accent: "text-amber-600", action: () => setTab("registrations") },
                { label: "Test Bookings (PKT)", value: bookings.length, accent: "text-brand-blue", action: () => setTab("bookings") },
                { label: "New Enquiries (PK)", value: newEnqCount, accent: "text-red-pen", action: () => setTab("enquiries") },
                { label: "Active Students", value: students.length, accent: "text-chalkboard", action: () => setTab("registrations") },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={stat.action}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
                  <p className={`mt-2 font-display text-4xl font-bold ${stat.accent}`}>
                    {stat.value}
                  </p>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-ink">Quick Summary</h2>
              <p className="mt-1 text-sm text-slate-600">
                Every student registration (`PKR-...`), Admission Test booking (`PKT-...`), and
                Write-to-Us query (`PK-...`) saved in Firestore appears live in the tabs above.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: REGISTRATIONS */}
        {tab === "registrations" && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">
              Student Registrations ({registrations.length})
            </h2>
            {registrations.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                No registrations found yet in Firestore.
              </div>
            ) : (
              <div className="grid gap-4">
                {registrations.map((reg) => {
                  const waHref = buildWhatsAppUrl(
                    `Hello ${reg.parentName}, regarding ${reg.studentName}'s registration (${reg.refCode}) at Prakash Kunj Education Institute.`
                  );
                  return (
                    <div
                      key={reg.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-brand-blue">
                              {reg.refCode}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                                reg.status === "active"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : reg.status === "rejected"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {reg.status}
                            </span>
                            {reg.assignedStudentId && (
                              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                                ID: {reg.assignedStudentId}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-display text-lg font-bold text-ink">
                            {reg.studentName} · {reg.className} ({reg.mode})
                          </h3>
                          <p className="mt-1 text-xs text-slate-600">
                            School: {reg.school} · DOB: {reg.dob} · Subjects:{" "}
                            {(reg.subjects ?? []).join(", ")}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            Parent: <strong>{reg.parentName}</strong> · +91 {reg.parentPhone} ·{" "}
                            {reg.address}
                          </p>
                          <p className="mt-1 text-[11px] text-slate-400">
                            Submitted: {formatDateIST(reg.createdAt)}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink hover:bg-slate-50"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                            WhatsApp
                          </a>
                          {reg.status === "pending" && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleApproveRegistration(reg)}
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-chalkboard px-3 text-xs font-bold text-white hover:opacity-90"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRejectRegistration(reg)}
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 text-xs font-bold text-red-700 hover:bg-red-100"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TEST BOOKINGS */}
        {tab === "bookings" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-ink">
                Admission Test Bookings ({filteredBookings.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={bookingClassFilter}
                  onChange={(e) => setBookingClassFilter(e.target.value)}
                  className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink"
                >
                  <option value="ALL">All Class Groups</option>
                  {ADMISSION_TEST_CONFIG.classGroups.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <select
                  value={bookingModeFilter}
                  onChange={(e) => setBookingModeFilter(e.target.value)}
                  className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink"
                >
                  <option value="ALL">All Modes</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
                <button
                  type="button"
                  onClick={exportBookingsCsv}
                  disabled={filteredBookings.length === 0}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-xs font-bold text-white disabled:opacity-40"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            {filteredBookings.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                No Admission Test bookings match the filter yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-[700px] text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Booking No</th>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Class / Mode</th>
                      <th className="px-4 py-3">Pincode</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-mono text-xs font-bold text-brand-blue">
                          {b.refCode}
                          <span className="block font-sans text-[10.5px] font-normal text-slate-400">
                            {formatDateIST(b.createdAt)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-ink">{b.fullName}</span>
                          <span className="block text-xs text-slate-500">+91 {b.phone}</span>
                        </td>
                        <td className="px-4 py-3">
                          {b.classGroup} · {b.mode}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs">{b.pincode}</td>
                        <td className="px-4 py-3">
                          <select
                            value={b.status}
                            onChange={(e) => handleUpdateBookingStatus(b.id, e.target.value)}
                            className="h-8 rounded border border-slate-300 bg-white px-2 text-xs font-semibold"
                          >
                            <option value="Booked">Booked</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <a
                            href={buildWhatsAppUrl(
                              `Hello ${b.fullName}, regarding your Admission Test booking ${b.refCode} (${b.classGroup}, ${b.mode}) at Prakash Kunj Education Institute.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1 rounded border border-slate-300 bg-white px-2.5 text-xs font-semibold text-ink hover:bg-slate-50"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                            Chat
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">
              Write to Us Enquiries ({enquiries.length})
            </h2>
            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                No enquiries received yet.
              </div>
            ) : (
              <div className="grid gap-4">
                {enquiries.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-brand-blue">
                            {q.refCode}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                            {q.className} · {q.subject}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-bold text-ink">
                          {q.name} — +91 {q.phone}
                        </h3>
                        <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700">
                          {q.message}
                        </p>
                        <p className="mt-2 text-[11px] text-slate-400">
                          {formatDateIST(q.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={q.status}
                          onChange={(e) => handleUpdateEnquiryStatus(q.id, e.target.value)}
                          className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold"
                        >
                          <option value="New">New</option>
                          <option value="Replied">Replied</option>
                          <option value="Closed">Closed</option>
                        </select>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello ${q.name}, replying to your query (${q.refCode}) at Prakash Kunj Education Institute.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1 rounded-lg bg-marigold px-3 text-xs font-bold text-ink"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SETTINGS (LIVE HOME PAGE CONTROLS) */}
        {tab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Book Your Test Settings
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Changes saved here update the home page live from Firestore{" "}
                <code className="font-mono">settings/admission_test</code>.
              </p>
            </div>

            <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-semibold text-ink">
              <input
                type="checkbox"
                checked={testEnabled}
                onChange={(e) => setTestEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#061B3A]"
              />
              Show &ldquo;Book Your Test&rdquo; section at the top of the home page
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Struck-through Original Price
                </label>
                <input
                  type="text"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Highlighted Final Price Ribbon
                </label>
                <input
                  type="text"
                  value={finalPrice}
                  onChange={(e) => setFinalPrice(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-ink">
                Upcoming Test Dates (one per line — leave blank to hide)
              </label>
              <textarea
                rows={4}
                value={testDatesText}
                onChange={(e) => setTestDatesText(e.target.value)}
                placeholder={"Sun, 10 Jan 2027 · 10:00 AM\nSun, 17 Jan 2027 · 10:00 AM"}
                className="w-full rounded-lg border border-slate-300 p-3 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex h-11 items-center rounded-lg bg-ink px-6 text-sm font-bold text-white hover:bg-brand-blue disabled:opacity-60"
            >
              {savingSettings ? "Saving…" : "Save Settings Live"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
