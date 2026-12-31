"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase/client";
import { fetchUserProfile, routeForRole } from "@/lib/firebase/roles";
import { SITE_CONFIG } from "@/config/site";

export type PortalLoginType = "student" | "offline-student" | "teacher" | "admin";

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000;

function friendlyAuthError(code: string | undefined, isAdminOrTeacher: boolean): string {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return isAdminOrTeacher
        ? "Invalid email or password."
        : "Account not found or password is incorrect. If you just registered online, please wait for Pankaj Kumar to approve your account.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is not enabled yet in Firebase Console (Authentication → Sign-in method).";
    case "auth/invalid-email":
      return "Please enter a valid email address or Student ID.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error connecting to authentication service. Check your internet connection.";
    default:
      return "Unable to sign in right now. Please try again or contact +91 7011262841.";
  }
}

export function RoleLoginForm({ portal }: { portal: PortalLoginType }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number>(0);
  const [missingRoleUid, setMissingRoleUid] = useState<{ uid: string; email: string } | null>(null);

  const isOffline = portal === "offline-student";
  const isAdmin = portal === "admin";
  const isTeacher = portal === "teacher";
  const isStaff = isAdmin || isTeacher;

  const resolvedEmail = (raw: string): string => {
    const trimmed = raw.trim();
    if (isOffline && !trimmed.includes("@")) {
      const cleanId = trimmed.toLowerCase().replace(/[^a-z0-9-]/g, "");
      return `${cleanId}@offline.prakashkunj.local`;
    }
    return trimmed;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (Date.now() < lockedUntil) {
      const secs = Math.ceil((lockedUntil - Date.now()) / 1000);
      setError(`Too many failed attempts. Please wait ${secs} seconds before trying again.`);
      return;
    }

    if (!identifier.trim() || !password) {
      setError(
        isOffline
          ? "Please enter your Student ID and password."
          : "Please enter your email address and password."
      );
      return;
    }

    if (!isFirebaseConfigured()) {
      setError("Firebase is not configured on this deployment yet.");
      return;
    }

    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      const cred = await signInWithEmailAndPassword(auth, resolvedEmail(identifier), password);
      const profile = await fetchUserProfile(cred.user.uid);

      // STRICT ROLE ENFORCEMENT — never let wrong role enter a different portal!
      if (!profile || profile.status !== "active") {
        if (isAdmin) {
          // Helpful one-time bootstrap info ONLY on dedicated /admin/login
          setMissingRoleUid({
            uid: cred.user.uid,
            email: cred.user.email ?? identifier.trim(),
          });
          setLoading(false);
          return;
        }
        await signOut(auth);
        setError(
          isTeacher
            ? "This account does not have active teacher access. Please contact the Admin."
            : "Your student account is not active yet. If you registered online, wait for Admin approval."
        );
        return;
      }

      if (isAdmin && profile.role !== "admin") {
        await signOut(auth);
        setError("Access denied. This login is restricted to authorized administrators only.");
        return;
      }

      if (isTeacher && profile.role !== "teacher" && profile.role !== "admin") {
        await signOut(auth);
        setError("Access denied. This login is for teachers and administrators only.");
        return;
      }

      if ((portal === "student" || portal === "offline-student") && profile.role !== "student") {
        await signOut(auth);
        setError("Please use the dedicated staff portal to sign in.");
        return;
      }

      setAttempts(0);
      router.push(routeForRole(profile.role));
    } catch (err: unknown) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= MAX_ATTEMPTS) {
        setLockedUntil(Date.now() + LOCKOUT_MS);
        setAttempts(0);
        setError("Too many failed attempts. Sign-in is paused for 60 seconds.");
      } else {
        const code =
          typeof err === "object" && err !== null && "code" in err
            ? String((err as { code?: string }).code)
            : undefined;
        setError(friendlyAuthError(code, isStaff));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setInfo("");
    if (isOffline) {
      setInfo(
        `Offline Student IDs cannot self-reset. Please call Pankaj Kumar at ${SITE_CONFIG.phonePrimary} for a new temporary password slip.`
      );
      return;
    }
    if (!identifier.trim() || !identifier.includes("@")) {
      setError("Enter your registered email address first, then click Forgot Password.");
      return;
    }
    try {
      await sendPasswordResetEmail(getFirebaseAuth(), identifier.trim());
      setInfo("If an account exists for that email, a password reset link has been sent.");
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: string }).code)
          : undefined;
      setError(friendlyAuthError(code, isStaff));
    }
  };

  if (missingRoleUid && isAdmin) {
    return (
      <div className="space-y-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-slate-800">
        <div className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <p className="font-bold text-ink">One-time Admin Profile Setup Needed</p>
            <p className="mt-1 leading-relaxed">
              Your Firebase Auth password worked for <strong>{missingRoleUid.email}</strong>, now
              add this role document in Firestore so security rules grant Admin access:
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-white p-3 font-mono text-[11px] leading-relaxed">
          <p>Collection: <strong>users</strong></p>
          <p className="break-all">Document ID: <strong>{missingRoleUid.uid}</strong></p>
          <p>role: <strong>&quot;admin&quot;</strong></p>
          <p>status: <strong>&quot;active&quot;</strong></p>
          <p>name: <strong>&quot;Pankaj Kumar&quot;</strong></p>
          <p>email: <strong>&quot;{missingRoleUid.email}&quot;</strong></p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="inline-flex h-9 items-center rounded-lg bg-ink px-4 text-xs font-bold text-white"
          >
            Done — Open Admin Dashboard
          </button>
          <button
            type="button"
            onClick={async () => {
              await signOut(getFirebaseAuth());
              setMissingRoleUid(null);
            }}
            className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor={`auth-id-${portal}`} className="mb-1 block text-xs font-bold text-ink">
          {isOffline
            ? "Student ID (from printed slip)"
            : isAdmin
              ? "Admin Email Address"
              : isTeacher
                ? "Teacher Email Address"
                : "Registered Email Address"}
        </label>
        <input
          id={`auth-id-${portal}`}
          type={isOffline ? "text" : "email"}
          autoComplete={isOffline ? "username" : "email"}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder={
            isOffline
              ? "e.g. PK-2027-1024"
              : isAdmin
                ? "pankumar185@gmail.com"
                : "you@example.com"
          }
          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
        />
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor={`auth-pw-${portal}`} className="text-xs font-bold text-ink">
            Password
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-[11px] font-semibold text-brand-blue hover:underline underline-offset-2"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <input
            id={`auth-pw-${portal}`}
            type={showPw ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-3 pr-10 text-sm text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={showPw ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-ink"
          >
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}
      {info && (
        <p className="rounded-lg border border-sky-200 bg-sky-50 p-2.5 text-xs font-semibold text-slate-800">
          {info}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg text-sm font-bold transition-colors disabled:opacity-60 ${
          isAdmin
            ? "bg-ink text-white hover:bg-brand-blue"
            : "bg-marigold text-ink hover:bg-[#e8a000]"
        }`}
      >
        {isAdmin ? <Lock className="h-4 w-4" /> : <KeyRound className="h-4 w-4" />}
        {loading
          ? "Signing in…"
          : isAdmin
            ? "Sign In to Admin Panel"
            : isTeacher
              ? "Sign In to Teacher Portal"
              : isOffline
                ? "Sign In with Student ID"
                : "Sign In"}
      </button>

      {isAdmin && (
        <p className="text-center text-[11px] text-slate-400">
          Restricted area · Protected by Firebase Auth &amp; Firestore Security Rules.
        </p>
      )}

      {!isStaff && (
        <div className="pt-1 text-center text-[11px] text-slate-500">
          Need admission help? Call{" "}
          <Link href="/contact" className="font-semibold text-ink underline">
            +91 7011262841
          </Link>
        </div>
      )}
    </form>
  );
}
