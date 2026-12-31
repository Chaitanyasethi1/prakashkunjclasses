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
  Copy,
  Download,
  Globe,
  KeyRound,
  LogOut,
  Mail,
  MessageCircle,
  Plus,
  Printer,
  RefreshCw,
  ShieldAlert,
  Trash2,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import {
  ADMISSION_TEST_CONFIG,
  ANNOUNCEMENT_CONFIG,
  BANNER_SLIDES,
  type AdmissionTestConfig,
  type AnnouncementConfig,
  type BannerSlide,
} from "@/config/addon";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import {
  generateTempPassword,
  getFirebaseAuth,
  getFirebaseDb,
  isFirebaseConfigured,
  provisionAuthUserWithoutLogout,
} from "@/lib/firebase/client";
import { fetchUserProfile, type UserProfile } from "@/lib/firebase/roles";

type TabId = "overview" | "registrations" | "bookings" | "enquiries" | "people" | "cms";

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
  createdAt: string;
};

type StudentDoc = {
  id: string;
  studentId: string;
  authUid?: string;
  loginEmail?: string;
  name: string;
  className: string;
  mode: string;
  parentPhone: string;
  status: string;
};

type TeacherDoc = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string;
  status: string;
};

type IssuedSlip = {
  role: "Student" | "Teacher";
  name: string;
  loginUrl: string;
  identifierLabel: string;
  identifier: string;
  email: string;
  password: string;
  phone?: string;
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
  const [teachers, setTeachers] = useState<TeacherDoc[]>([]);
  const [fetching, setFetching] = useState(false);
  const [toast, setToast] = useState("");
  const [errMsg, setErrMsg] = useState("");

  // Provisioning modal / slip
  const [approveModal, setApproveModal] = useState<{
    reg: RegistrationDoc;
    studentId: string;
    loginEmail: string;
    tempPassword: string;
    useOfflineId: boolean;
  } | null>(null);
  const [provisioning, setProvisioning] = useState(false);
  const [issuedSlip, setIssuedSlip] = useState<IssuedSlip | null>(null);

  // Add Teacher form
  const [tName, setTName] = useState("");
  const [tEmail, setTEmail] = useState("");
  const [tPhone, setTPhone] = useState("");
  const [tSubjects, setTSubjects] = useState("Maths & Science");
  const [tPass, setTPass] = useState(() => generateTempPassword("PkT"));

  // Add Direct Offline Student form
  const [sName, setSName] = useState("");
  const [sClass, setSClass] = useState("Class X");
  const [sMode, setSMode] = useState<"offline" | "online">("offline");
  const [sPhone, setSPhone] = useState("");
  const [sPass, setSPass] = useState(() => generateTempPassword("PkS"));

  // Booking filters
  const [bookingClassFilter, setBookingClassFilter] = useState("ALL");
  const [bookingModeFilter, setBookingModeFilter] = useState("ALL");

  // CMS: Book Your Test
  const [testEnabled, setTestEnabled] = useState(ADMISSION_TEST_CONFIG.enabled);
  const [testTag, setTestTag] = useState(ADMISSION_TEST_CONFIG.tagEn);
  const [testHeadline, setTestHeadline] = useState(ADMISSION_TEST_CONFIG.headlineEn);
  const [originalPrice, setOriginalPrice] = useState(ADMISSION_TEST_CONFIG.originalPrice);
  const [finalPrice, setFinalPrice] = useState(ADMISSION_TEST_CONFIG.finalPrice);
  const [testDatesText, setTestDatesText] = useState("");

  // CMS: Banners
  const [slides, setSlides] = useState<BannerSlide[]>(BANNER_SLIDES);

  // CMS: Announcement Popup
  const [popupCfg, setPopupCfg] = useState<AnnouncementConfig>(ANNOUNCEMENT_CONFIG);
  const [popupHighlightsText, setPopupHighlightsText] = useState("");
  const [savingCms, setSavingCms] = useState(false);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const loadAll = useCallback(async () => {
    setFetching(true);
    setErrMsg("");
    try {
      const db = getFirebaseDb();
      const [regSnap, bookSnap, enqSnap, stuSnap, teaSnap, setTestSnap, setBanSnap, setPopSnap] =
        await Promise.all([
          getDocs(query(collection(db, "registrations"), orderBy("createdAt", "desc"))),
          getDocs(query(collection(db, "test_bookings"), orderBy("createdAt", "desc"))),
          getDocs(query(collection(db, "enquiries"), orderBy("createdAt", "desc"))),
          getDocs(collection(db, "students")),
          getDocs(collection(db, "teachers")),
          getDoc(doc(db, "settings", "admission_test")),
          getDoc(doc(db, "settings", "banners")),
          getDoc(doc(db, "settings", "announcement")),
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
      setTeachers(
        teaSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TeacherDoc, "id">) }))
      );

      if (setTestSnap.exists()) {
        const s = setTestSnap.data() as Partial<AdmissionTestConfig>;
        if (typeof s.enabled === "boolean") setTestEnabled(s.enabled);
        if (s.tagEn) setTestTag(s.tagEn);
        if (s.headlineEn) setTestHeadline(s.headlineEn);
        if (s.originalPrice) setOriginalPrice(s.originalPrice);
        if (s.finalPrice) setFinalPrice(s.finalPrice);
        if (Array.isArray(s.testDates)) setTestDatesText(s.testDates.join("\n"));
      }
      if (setBanSnap.exists()) {
        const b = setBanSnap.data();
        if (Array.isArray(b.slides) && b.slides.length > 0) setSlides(b.slides as BannerSlide[]);
      }
      if (setPopSnap.exists()) {
        const p = setPopSnap.data() as Partial<AnnouncementConfig>;
        setPopupCfg((prev) => ({ ...prev, ...p }));
        if (Array.isArray(p.highlightsEn)) setPopupHighlightsText(p.highlightsEn.join("\n"));
      }
    } catch (e) {
      setErrMsg(
        e instanceof Error
          ? e.message
          : "Could not load records. Verify updated firestore.rules are published."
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

  // Open approve + login creation modal
  const openApproveModal = (reg: RegistrationDoc) => {
    const studentId = `PK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const hasEmail = Boolean(reg.parentEmail && reg.parentEmail.includes("@"));
    setApproveModal({
      reg,
      studentId,
      loginEmail: hasEmail ? String(reg.parentEmail) : `${studentId.toLowerCase()}@offline.prakashkunj.local`,
      tempPassword: generateTempPassword("PkS"),
      useOfflineId: !hasEmail,
    });
  };

  const confirmApproveAndCreateLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!approveModal) return;
    setProvisioning(true);
    setErrMsg("");
    try {
      const { reg, studentId, tempPassword, useOfflineId } = approveModal;
      const email = useOfflineId
        ? `${studentId.toLowerCase()}@offline.prakashkunj.local`
        : approveModal.loginEmail.trim();

      if (tempPassword.length < 6) {
        setErrMsg("Password must be at least 6 characters.");
        setProvisioning(false);
        return;
      }

      const authUser = await provisionAuthUserWithoutLogout(email, tempPassword);
      const db = getFirebaseDb();

      await setDoc(doc(db, "users", authUser.uid), {
        uid: authUser.uid,
        email,
        name: reg.studentName,
        role: "student",
        status: "active",
        studentId,
        mustChangePassword: true,
        createdAt: new Date().toISOString(),
      });

      await setDoc(doc(db, "students", studentId), {
        studentId,
        authUid: authUser.uid,
        loginEmail: email,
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

      await updateDoc(doc(db, "registrations", reg.id), {
        status: "active",
        assignedStudentId: studentId,
        approvedAt: new Date().toISOString(),
        approvedBy: currentUid,
      });

      await addDoc(collection(db, "audit_logs"), {
        action: "approve_registration_create_login",
        targetId: reg.refCode,
        studentId,
        actorUid: currentUid,
        createdAt: new Date().toISOString(),
      });

      setIssuedSlip({
        role: "Student",
        name: reg.studentName,
        loginUrl: useOfflineId ? "/offline-portal" : "/login",
        identifierLabel: useOfflineId ? "Student ID" : "Email",
        identifier: useOfflineId ? studentId : email,
        email,
        password: tempPassword,
        phone: reg.parentPhone,
      });
      setApproveModal(null);
      flash(`Approved ${reg.studentName} & created live login!`);
      await loadAll();
    } catch (e) {
      setErrMsg(
        e instanceof Error
          ? e.message
          : "Could not create login (email may already exist in Firebase Auth)."
      );
    } finally {
      setProvisioning(false);
    }
  };

  const handleAddTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    setProvisioning(true);
    setErrMsg("");
    try {
      if (tPass.length < 6) {
        setErrMsg("Teacher password must be at least 6 characters.");
        setProvisioning(false);
        return;
      }
      const authUser = await provisionAuthUserWithoutLogout(tEmail.trim(), tPass);
      const db = getFirebaseDb();
      await setDoc(doc(db, "users", authUser.uid), {
        uid: authUser.uid,
        email: tEmail.trim(),
        name: tName.trim(),
        role: "teacher",
        status: "active",
        mustChangePassword: true,
        createdAt: new Date().toISOString(),
      });
      await setDoc(doc(db, "teachers", authUser.uid), {
        name: tName.trim(),
        email: tEmail.trim(),
        phone: tPhone.trim(),
        subjects: tSubjects.trim(),
        status: "active",
        createdAt: new Date().toISOString(),
      });
      setIssuedSlip({
        role: "Teacher",
        name: tName.trim(),
        loginUrl: "/teacher/login",
        identifierLabel: "Teacher Email",
        identifier: tEmail.trim(),
        email: tEmail.trim(),
        password: tPass,
        phone: tPhone.trim(),
      });
      setTName("");
      setTEmail("");
      setTPhone("");
      setTPass(generateTempPassword("PkT"));
      flash("Teacher login created!");
      await loadAll();
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not create teacher login.");
    } finally {
      setProvisioning(false);
    }
  };

  const handleAddDirectStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setProvisioning(true);
    setErrMsg("");
    try {
      if (sPass.length < 6) {
        setErrMsg("Password must be at least 6 characters.");
        setProvisioning(false);
        return;
      }
      const studentId = `PK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const email = `${studentId.toLowerCase()}@offline.prakashkunj.local`;
      const authUser = await provisionAuthUserWithoutLogout(email, sPass);
      const db = getFirebaseDb();
      await setDoc(doc(db, "users", authUser.uid), {
        uid: authUser.uid,
        email,
        name: sName.trim(),
        role: "student",
        status: "active",
        studentId,
        mustChangePassword: true,
        createdAt: new Date().toISOString(),
      });
      await setDoc(doc(db, "students", studentId), {
        studentId,
        authUid: authUser.uid,
        loginEmail: email,
        name: sName.trim(),
        className: sClass,
        mode: sMode,
        parentPhone: sPhone.trim(),
        status: "active",
        createdAt: new Date().toISOString(),
      });
      setIssuedSlip({
        role: "Student",
        name: sName.trim(),
        loginUrl: "/offline-portal",
        identifierLabel: "Student ID",
        identifier: studentId,
        email,
        password: sPass,
        phone: sPhone.trim(),
      });
      setSName("");
      setSPhone("");
      setSPass(generateTempPassword("PkS"));
      flash(`Created Student ID ${studentId} with live login!`);
      await loadAll();
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not create student.");
    } finally {
      setProvisioning(false);
    }
  };

  const handleRejectRegistration = async (reg: RegistrationDoc) => {
    try {
      await updateDoc(doc(getFirebaseDb(), "registrations", reg.id), {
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

  const saveAdmissionTestCms = async () => {
    setSavingCms(true);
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
          tagEn: testTag.trim() || "Admission Test 2027",
          headlineEn: testHeadline.trim() || "Apna level jaano. Book Your Test",
          originalPrice: originalPrice.trim() || "₹299",
          finalPrice: finalPrice.trim() || "₹0 (FREE)",
          testDates: dates,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUid,
        },
        { merge: true }
      );
      flash("Book Your Test section updated live!");
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not save Admission Test settings");
    } finally {
      setSavingCms(false);
    }
  };

  const saveBannersCms = async () => {
    setSavingCms(true);
    setErrMsg("");
    try {
      await setDoc(doc(getFirebaseDb(), "settings", "banners"), {
        slides: slides.map((s, idx) => ({ ...s, order: idx + 1 })),
        updatedAt: new Date().toISOString(),
        updatedBy: currentUid,
      });
      flash("Home banners updated live!");
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not save banners");
    } finally {
      setSavingCms(false);
    }
  };

  const savePopupCms = async () => {
    setSavingCms(true);
    setErrMsg("");
    try {
      const highlightsEn = popupHighlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      await setDoc(doc(getFirebaseDb(), "settings", "announcement"), {
        ...popupCfg,
        highlightsEn,
        highlightsHi: highlightsEn,
        updatedAt: new Date().toISOString(),
        updatedBy: currentUid,
      });
      flash("Announcement Popup updated live!");
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not save popup settings");
    } finally {
      setSavingCms(false);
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
            Please sign in with an authorized Admin account to manage students, teachers,
            bookings, and website content.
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
            Signed in as <strong>{currentEmail}</strong>, which lacks an active{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">admin</code> role
            doc at <code className="font-mono text-xs">users/{currentUid}</code>.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-10 items-center rounded-lg bg-marigold px-4 text-sm font-bold text-ink"
            >
              Refresh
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

  const pendingRegCount = registrations.filter((r) => r.status === "pending").length;
  const newEnqCount = enquiries.filter((e) => e.status === "New").length;

  const tabs: { id: TabId; label: string; count?: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: Users },
    { id: "registrations", label: "Registrations", count: pendingRegCount, icon: UserPlus },
    { id: "bookings", label: "Test Bookings", count: bookings.length, icon: ClipboardCheck },
    { id: "enquiries", label: "Enquiries", count: newEnqCount, icon: Mail },
    { id: "people", label: "Users & Teachers", count: students.length + teachers.length, icon: KeyRound },
    { id: "cms", label: "Banners & Site CMS", icon: Globe },
  ];

  return (
    <div className="min-h-[82vh] bg-[#F4F7FC] pb-16">
      {/* Top Admin Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
              Admin Console · {SITE_CONFIG.name}
            </p>
            <h1 className="font-display text-2xl font-bold text-ink">
              Welcome, {profile?.name || "Pankaj Kumar"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/teacher"
              className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              Teacher View
            </Link>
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

        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-3 text-xs font-bold transition-colors sm:text-sm ${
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Pending Registrations", value: pendingRegCount, accent: "text-amber-600", action: () => setTab("registrations") },
              { label: "Test Bookings (PKT)", value: bookings.length, accent: "text-brand-blue", action: () => setTab("bookings") },
              { label: "New Enquiries (PK)", value: newEnqCount, accent: "text-red-pen", action: () => setTab("enquiries") },
              { label: "Students & Teachers", value: students.length + teachers.length, accent: "text-chalkboard", action: () => setTab("people") },
            ].map((stat) => (
              <button
                key={stat.label}
                type="button"
                onClick={stat.action}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm hover:shadow-md"
              >
                <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
                <p className={`mt-2 font-display text-4xl font-bold ${stat.accent}`}>{stat.value}</p>
              </button>
            ))}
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
                No registrations found yet.
              </div>
            ) : (
              <div className="grid gap-4">
                {registrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-brand-blue">{reg.refCode}</span>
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
                          School: {reg.school} · DOB: {reg.dob} · Subjects: {(reg.subjects ?? []).join(", ")}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          Parent: <strong>{reg.parentName}</strong> · +91 {reg.parentPhone}
                          {reg.parentEmail ? ` · ${reg.parentEmail}` : ""} · {reg.address}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">{formatDateIST(reg.createdAt)}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={buildWhatsAppUrl(
                            `Hello ${reg.parentName}, regarding ${reg.studentName}'s registration (${reg.refCode}) at Prakash Kunj Education Institute.`
                          )}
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
                              onClick={() => openApproveModal(reg)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-chalkboard px-3 text-xs font-bold text-white"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Approve &amp; Create Login
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRejectRegistration(reg)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 text-xs font-bold text-red-700"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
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
                  className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold"
                >
                  <option value="ALL">All Class Groups</option>
                  {ADMISSION_TEST_CONFIG.classGroups.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                <select
                  value={bookingModeFilter}
                  onChange={(e) => setBookingModeFilter(e.target.value)}
                  className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold"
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
                No Admission Test bookings found.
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
                      <th className="px-4 py-3">Chat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((b) => (
                      <tr key={b.id}>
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
                        <td className="px-4 py-3">{b.classGroup} · {b.mode}</td>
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
                              `Hello ${b.fullName}, regarding Admission Test booking ${b.refCode} (${b.classGroup}, ${b.mode}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1 rounded border border-slate-300 bg-white px-2.5 text-xs font-semibold"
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
                  <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-brand-blue">{q.refCode}</span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                            {q.className} · {q.subject}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-bold text-ink">
                          {q.name} — +91 {q.phone}
                        </h3>
                        <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700">{q.message}</p>
                        <p className="mt-2 text-[11px] text-slate-400">{formatDateIST(q.createdAt)}</p>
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
                          href={buildWhatsAppUrl(`Hello ${q.name}, replying to your query (${q.refCode}).`)}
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

        {/* TAB 5: USERS & TEACHERS (CREATE REAL LOGINS WITHOUT LOGOUT!) */}
        {tab === "people" && (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Create Teacher Login */}
              <form
                onSubmit={handleAddTeacher}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-display text-lg font-bold text-ink">Add Teacher Login</h2>
                <p className="text-xs text-slate-500">
                  Creates a real Firebase Auth account for <code className="font-mono">/teacher/login</code> without logging you out.
                </p>
                <input required value={tName} onChange={(e) => setTName(e.target.value)} placeholder="Teacher Full Name" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
                <input required type="email" value={tEmail} onChange={(e) => setTEmail(e.target.value)} placeholder="Teacher Email" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input value={tPhone} onChange={(e) => setTPhone(e.target.value)} placeholder="Phone" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
                  <input value={tSubjects} onChange={(e) => setTSubjects(e.target.value)} placeholder="Subjects" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
                </div>
                <input required value={tPass} onChange={(e) => setTPass(e.target.value)} placeholder="Temp Password (6+ chars)" className="h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm" />
                <button disabled={provisioning} type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-chalkboard px-5 text-xs font-bold text-white disabled:opacity-60">
                  <Plus className="h-4 w-4" />
                  {provisioning ? "Creating…" : "Create Teacher Login"}
                </button>
              </form>

              {/* Create Direct Offline Student Login */}
              <form
                onSubmit={handleAddDirectStudent}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-display text-lg font-bold text-ink">Add Offline Student ID &amp; Password</h2>
                <p className="text-xs text-slate-500">
                  Generates a Student ID (<code className="font-mono">PK-2027-XXXX</code>) + real login for <code className="font-mono">/offline-portal</code>.
                </p>
                <input required value={sName} onChange={(e) => setSName(e.target.value)} placeholder="Student Full Name" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <select value={sClass} onChange={(e) => setSClass(e.target.value)} className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm">
                    {["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <select value={sMode} onChange={(e) => setSMode(e.target.value as "offline" | "online")} className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm">
                    <option value="offline">Offline</option>
                    <option value="online">Online</option>
                  </select>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input value={sPhone} onChange={(e) => setSPhone(e.target.value)} placeholder="Parent Mobile" className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
                  <input required value={sPass} onChange={(e) => setSPass(e.target.value)} placeholder="Temp Password" className="h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm" />
                </div>
                <button disabled={provisioning} type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-5 text-xs font-bold text-white disabled:opacity-60">
                  <KeyRound className="h-4 w-4" />
                  {provisioning ? "Creating…" : "Create Student ID & Login"}
                </button>
              </form>
            </div>

            {/* Active Lists */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink">Teachers ({teachers.length})</h3>
                <div className="mt-3 divide-y divide-slate-100 text-xs">
                  {teachers.length === 0 && <p className="py-2 text-slate-500">No teachers added yet.</p>}
                  {teachers.map((t) => (
                    <div key={t.id} className="py-2.5">
                      <p className="font-bold text-ink">{t.name} — {t.subjects}</p>
                      <p className="text-slate-500">{t.email} · {t.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink">Students ({students.length})</h3>
                <div className="mt-3 divide-y divide-slate-100 text-xs">
                  {students.length === 0 && <p className="py-2 text-slate-500">No active students yet.</p>}
                  {students.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-2 py-2.5">
                      <div>
                        <p className="font-bold text-ink">
                          {s.name} <span className="font-mono text-brand-blue">({s.studentId})</span>
                        </p>
                        <p className="text-slate-500">{s.className} · {s.mode} · {s.parentPhone}</p>
                      </div>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 capitalize">{s.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: FULL WEBSITE & BANNER CMS */}
        {tab === "cms" && (
          <div className="space-y-8">
            {/* 1. Book Your Test editor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-ink">1. Book Your Test Section</h2>
                  <p className="text-xs text-slate-500">Updates live on the Home page immediately.</p>
                </div>
                <button disabled={savingCms} onClick={saveAdmissionTestCms} type="button" className="h-9 rounded-lg bg-ink px-4 text-xs font-bold text-white">
                  Save Section
                </button>
              </div>
              <label className="flex items-center gap-2.5 rounded-lg bg-slate-50 p-3 text-sm font-semibold">
                <input type="checkbox" checked={testEnabled} onChange={(e) => setTestEnabled(e.target.checked)} className="h-4 w-4 accent-[#061B3A]" />
                Show &ldquo;Book Your Test&rdquo; section on Home page
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <input value={testTag} onChange={(e) => setTestTag(e.target.value)} placeholder="Small tag (e.g. Admission Test 2027)" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={testHeadline} onChange={(e) => setTestHeadline(e.target.value)} placeholder="Headline" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} placeholder="Old price (₹299)" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={finalPrice} onChange={(e) => setFinalPrice(e.target.value)} placeholder="Final price (₹0 (FREE))" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
              </div>
              <textarea rows={3} value={testDatesText} onChange={(e) => setTestDatesText(e.target.value)} placeholder="Test dates (one per line, leave blank to hide)" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
            </div>

            {/* 2. Home Banners editor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-ink">2. Home Banner Carousel ({slides.length}/5)</h2>
                  <p className="text-xs text-slate-500">Edit headlines, links, visibility, images, and theme colours for every slide.</p>
                </div>
                <div className="flex gap-2">
                  {slides.length < 5 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSlides((prev) => [
                          ...prev,
                          {
                            id: `slide-${Date.now()}`,
                            order: prev.length + 1,
                            visible: true,
                            theme: "navy",
                            eyebrowEn: "New Notice",
                            eyebrowHi: "नई सूचना",
                            titleEn: "New Batch Headline",
                            titleHi: "नए बैच का शीर्षक",
                            subtitleEn: "Write details here.",
                            subtitleHi: "विवरण यहाँ लिखें।",
                            ctaLabelEn: "Enquire Now",
                            ctaLabelHi: "जानकारी लें",
                            ctaHref: "/#book-your-test",
                            desktopImage: "/images/banner-classes-wide.jpg",
                            mobileImage: "/images/banner-classes-mobile.jpg",
                            alt: "Prakash Kunj banner",
                          },
                        ])
                      }
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Slide
                    </button>
                  )}
                  <button disabled={savingCms} onClick={saveBannersCms} type="button" className="h-9 rounded-lg bg-ink px-4 text-xs font-bold text-white">
                    Save Banners
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {slides.map((sl, idx) => (
                  <div key={sl.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="flex items-center gap-2 text-xs font-bold text-ink">
                        <input
                          type="checkbox"
                          checked={sl.visible}
                          onChange={(e) =>
                            setSlides((prev) =>
                              prev.map((x, i) => (i === idx ? { ...x, visible: e.target.checked } : x))
                            )
                          }
                        />
                        Slide {idx + 1} visible
                      </label>
                      <button
                        type="button"
                        onClick={() => setSlides((prev) => prev.filter((_, i) => i !== idx))}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      <input value={sl.titleEn} onChange={(e) => setSlides((p) => p.map((x, i) => (i === idx ? { ...x, titleEn: e.target.value, titleHi: e.target.value } : x)))} placeholder="Slide Headline" className="h-9 rounded border border-slate-300 bg-white px-2.5 text-xs" />
                      <input value={sl.subtitleEn} onChange={(e) => setSlides((p) => p.map((x, i) => (i === idx ? { ...x, subtitleEn: e.target.value, subtitleHi: e.target.value } : x)))} placeholder="Subtitle" className="h-9 rounded border border-slate-300 bg-white px-2.5 text-xs" />
                      <select value={sl.theme} onChange={(e) => setSlides((p) => p.map((x, i) => (i === idx ? { ...x, theme: e.target.value as BannerSlide["theme"] } : x)))} className="h-9 rounded border border-slate-300 bg-white px-2.5 text-xs">
                        <option value="paper">Paper (Light)</option>
                        <option value="navy">Midnight Navy</option>
                        <option value="chalkboard">Chalkboard Green</option>
                        <option value="cobalt">Cobalt Blue</option>
                      </select>
                      <input value={sl.ctaLabelEn} onChange={(e) => setSlides((p) => p.map((x, i) => (i === idx ? { ...x, ctaLabelEn: e.target.value, ctaLabelHi: e.target.value } : x)))} placeholder="Button Label" className="h-9 rounded border border-slate-300 bg-white px-2.5 text-xs" />
                      <input value={sl.ctaHref} onChange={(e) => setSlides((p) => p.map((x, i) => (i === idx ? { ...x, ctaHref: e.target.value } : x)))} placeholder="Button Link (/courses/...)" className="h-9 rounded border border-slate-300 bg-white px-2.5 text-xs" />
                      <input value={sl.desktopImage} onChange={(e) => setSlides((p) => p.map((x, i) => (i === idx ? { ...x, desktopImage: e.target.value } : x)))} placeholder="Desktop Image URL" className="h-9 rounded border border-slate-300 bg-white px-2.5 text-xs" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Announcement Popup editor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-ink">3. Announcement Popup</h2>
                  <p className="text-xs text-slate-500">Opens once per session after 8s (never while filling forms).</p>
                </div>
                <button disabled={savingCms} onClick={savePopupCms} type="button" className="h-9 rounded-lg bg-ink px-4 text-xs font-bold text-white">
                  Save Popup
                </button>
              </div>
              <label className="flex items-center gap-2.5 rounded-lg bg-slate-50 p-3 text-sm font-semibold">
                <input type="checkbox" checked={popupCfg.enabled} onChange={(e) => setPopupCfg((p) => ({ ...p, enabled: e.target.checked }))} className="h-4 w-4 accent-[#061B3A]" />
                Enable Announcement Popup on public site
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <input value={popupCfg.titleEn} onChange={(e) => setPopupCfg((p) => ({ ...p, titleEn: e.target.value, titleHi: e.target.value }))} placeholder="Popup Title" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={popupCfg.batchEn} onChange={(e) => setPopupCfg((p) => ({ ...p, batchEn: e.target.value, batchHi: e.target.value }))} placeholder="Batch Name" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={popupCfg.startDateEn} onChange={(e) => setPopupCfg((p) => ({ ...p, startDateEn: e.target.value, startDateHi: e.target.value }))} placeholder="Start Date text" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input type="date" value={popupCfg.expiryDateISO ?? ""} onChange={(e) => setPopupCfg((p) => ({ ...p, expiryDateISO: e.target.value || null }))} className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={popupCfg.ctaLabelEn} onChange={(e) => setPopupCfg((p) => ({ ...p, ctaLabelEn: e.target.value, ctaLabelHi: e.target.value }))} placeholder="Button Label" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
                <input value={popupCfg.ctaHref} onChange={(e) => setPopupCfg((p) => ({ ...p, ctaHref: e.target.value }))} placeholder="Button Link" className="h-10 rounded-lg border border-slate-300 px-3 text-sm" />
              </div>
              <textarea rows={3} value={popupHighlightsText} onChange={(e) => setPopupHighlightsText(e.target.value)} placeholder="Highlights (one per line)" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
            </div>
          </div>
        )}
      </div>

      {/* MODAL: Approve Registration & Create Real Login */}
      {approveModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/60 p-4">
          <form
            onSubmit={confirmApproveAndCreateLogin}
            className="relative w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <button type="button" onClick={() => setApproveModal(null)} className="absolute right-4 top-4 text-slate-400 hover:text-ink">
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-display text-xl font-bold text-ink">
              Approve &amp; Create Student Login
            </h3>
            <p className="text-xs text-slate-600">
              For <strong>{approveModal.reg.studentName}</strong> ({approveModal.reg.refCode}). This creates a real Firebase Auth account without logging you out.
            </p>
            <label className="flex items-center gap-2 text-xs font-semibold text-ink">
              <input
                type="checkbox"
                checked={approveModal.useOfflineId}
                onChange={(e) =>
                  setApproveModal((m) => (m ? { ...m, useOfflineId: e.target.checked } : null))
                }
              />
              Use Student ID login (<code className="font-mono">/offline-portal</code>) instead of email
            </label>
            <div>
              <label className="mb-1 block text-xs font-bold">Student ID</label>
              <input
                required
                value={approveModal.studentId}
                onChange={(e) => setApproveModal((m) => (m ? { ...m, studentId: e.target.value } : null))}
                className="h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
              />
            </div>
            {!approveModal.useOfflineId && (
              <div>
                <label className="mb-1 block text-xs font-bold">Login Email</label>
                <input
                  required
                  type="email"
                  value={approveModal.loginEmail}
                  onChange={(e) => setApproveModal((m) => (m ? { ...m, loginEmail: e.target.value } : null))}
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-bold">Temporary Password (6+ chars)</label>
              <input
                required
                value={approveModal.tempPassword}
                onChange={(e) => setApproveModal((m) => (m ? { ...m, tempPassword: e.target.value } : null))}
                className="h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
              />
            </div>
            <button disabled={provisioning} type="submit" className="h-11 w-full rounded-lg bg-chalkboard text-sm font-bold text-white disabled:opacity-60">
              {provisioning ? "Creating Login…" : "Approve & Generate Credentials Slip"}
            </button>
          </form>
        </div>
      )}

      {/* MODAL: Printable Issued Credentials Slip */}
      {issuedSlip && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/65 p-4">
          <div className="relative w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <button type="button" onClick={() => setIssuedSlip(null)} className="absolute right-4 top-4 text-slate-400 hover:text-ink no-print">
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-chalkboard">
              {issuedSlip.role} Login Created
            </p>
            <h3 className="font-display text-2xl font-bold text-ink">{issuedSlip.name}</h3>
            <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs">
              <p>Portal: <strong>{issuedSlip.loginUrl}</strong></p>
              <p>{issuedSlip.identifierLabel}: <strong>{issuedSlip.identifier}</strong></p>
              <p>Temp Password: <strong>{issuedSlip.password}</strong></p>
            </div>
            <p className="text-[11px] text-slate-500">
              Share securely with the {issuedSlip.role.toLowerCase()} / parent and ask them to change the password after first login.
            </p>
            <div className="flex flex-wrap gap-2 no-print">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `Prakash Kunj ${issuedSlip.role} Login\nURL: ${window.location.origin}${issuedSlip.loginUrl}\n${issuedSlip.identifierLabel}: ${issuedSlip.identifier}\nPassword: ${issuedSlip.password}`
                  );
                  flash("Credentials copied!");
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-bold"
              >
                <Copy className="h-3.5 w-3.5" /> Copy
              </button>
              <button type="button" onClick={() => window.print()} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-bold">
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Prakash Kunj ${issuedSlip.role} Login Details:\nPortal: ${typeof window !== "undefined" ? window.location.origin : ""}${issuedSlip.loginUrl}\n${issuedSlip.identifierLabel}: ${issuedSlip.identifier}\nTemporary Password: ${issuedSlip.password}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-marigold px-4 text-xs font-bold text-ink"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Share on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
