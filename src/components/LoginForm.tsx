"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase/client";
import { fetchUserProfile, routeForRole } from "@/lib/firebase/roles";
import { SITE_CONFIG } from "@/config/site";

type Mode = "email" | "student-id";
type RoleHint = "student" | "teacher" | "admin";

function friendlyAuthError(code: string | undefined): string {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Account not found or password is incorrect. If you just registered online, please wait for Pankaj Kumar to approve and activate your account.";
    case "auth/operation-not-allowed":
      return "Firebase Email/Password Sign-In is not enabled yet in the Firebase Console. Please enable Authentication → Email/Password in project prakash-kunj.";
    case "auth/invalid-email":
      return "Please enter a valid email address or Student ID.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a few minutes or contact +91 7011262841.";
    case "auth/network-request-failed":
      return "Network error connecting to Firebase Auth. Please check your internet connection.";
    default:
      return "Unable to sign in right now. Please verify your details or call +91 7011262841.";
  }
}

export function LoginForm({ mode = "email" }: { mode?: Mode }) {
  const router = useRouter();
  const [roleHint, setRoleHint] = useState<RoleHint>("student");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [signedInUser, setSignedInUser] = useState<{
    email: string;
    uid: string;
    needsRoleSetup?: boolean;
  } | null>(null);

  const isOffline = mode === "student-id";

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

    if (!identifier.trim() || !password) {
      setError(
        isOffline
          ? "Please enter your Student ID and password."
          : "Please enter your email address and password."
      );
      return;
    }

    if (!isFirebaseConfigured()) {
      setError("Firebase client keys are not configured on this deployment yet.");
      return;
    }

    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      const cred = await signInWithEmailAndPassword(auth, resolvedEmail(identifier), password);
      try {
        const profile = await fetchUserProfile(cred.user.uid);
        if (profile && profile.status === "active") {
          router.push(routeForRole(profile.role));
          return;
        }
        setSignedInUser({
          email: cred.user.email ?? identifier.trim(),
          uid: cred.user.uid,
          needsRoleSetup: true,
        });
      } catch {
        setSignedInUser({
          email: cred.user.email ?? identifier.trim(),
          uid: cred.user.uid,
          needsRoleSetup: true,
        });
      }
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: string }).code)
          : undefined;
      setError(friendlyAuthError(code));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setInfo("");
    if (isOffline) {
      setInfo(
        `Offline Student IDs cannot self-reset yet. Please call Pankaj Kumar at ${SITE_CONFIG.phonePrimary} for a new temporary password slip.`
      );
      return;
    }
    if (!identifier.trim() || !identifier.includes("@")) {
      setError("Enter your registered email address first, then click Forgot Password.");
      return;
    }
    if (!isFirebaseConfigured()) {
      setError("Firebase is not configured yet.");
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
      setError(friendlyAuthError(code));
    }
  };

  if (signedInUser) {
    return (
      <div className="space-y-4 border-2 border-chalkboard bg-chalkboard/10 p-4 text-sm text-ink">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-chalkboard" />
          <div>
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-chalkboard">
              Signed In
            </p>
            <p className="mt-0.5 font-bold break-all">{signedInUser.email}</p>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-slate-700">
          Login succeeded, but no active role document was found at{" "}
          <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
            users/{signedInUser.uid}
          </code>{" "}
          in Firestore.
        </p>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11.5px] leading-relaxed text-slate-800">
          <p className="font-bold">To enable Admin access (one-time setup):</p>
          <p className="mt-1">
            Open Firebase Console → Firestore → Collection <code className="font-mono">users</code>{" "}
            → Document ID <code className="break-all font-mono font-bold">{signedInUser.uid}</code>{" "}
            → add fields: <code className="font-mono">role: &quot;admin&quot;</code>,{" "}
            <code className="font-mono">status: &quot;active&quot;</code>,{" "}
            <code className="font-mono">email: &quot;{signedInUser.email}&quot;</code>,{" "}
            <code className="font-mono">name: &quot;Pankaj Kumar&quot;</code>. Then refresh and open{" "}
            <Link href="/admin" className="font-bold text-brand-blue underline">
              /admin
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/"
            className="inline-flex h-10 items-center border-2 border-ink bg-marigold px-4 text-xs font-bold text-ink"
          >
            Back to Home
          </Link>
          <button
            type="button"
            onClick={async () => {
              try {
                await getFirebaseAuth().signOut();
              } catch {
                // ignore
              }
              setSignedInUser(null);
              setPassword("");
            }}
            className="inline-flex h-10 items-center border border-ink bg-paper px-4 text-xs font-bold text-ink"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {!isOffline && (
        <div>
          <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-graphite">
            Signing in as
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: "student", label: "Student" },
                { id: "teacher", label: "Teacher" },
                { id: "admin", label: "Admin" },
              ] as const
            ).map((r) => {
              const active = roleHint === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoleHint(r.id)}
                  className={`h-9 border font-mono text-[11px] font-bold transition-colors ${
                    active
                      ? "border-ink bg-ink text-paper shadow-[2px_2px_0_#FFB000]"
                      : "border-ink/30 bg-white text-ink hover:border-ink"
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-graphite">
            {roleHint === "student" &&
              "For approved online students. Offline classroom students should use Student ID Portal."}
            {roleHint === "teacher" &&
              "Teacher accounts are created/invited by the Admin (Pankaj Kumar)."}
            {roleHint === "admin" &&
              "Owner/Admin login only. Role access is verified strictly via Firebase Security Rules."}
          </p>
        </div>
      )}

      <div>
        <label htmlFor="auth-id" className="mb-1 block text-xs font-bold text-ink">
          {isOffline ? "Student ID (from printed slip)" : "Email Address"}
        </label>
        <input
          id="auth-id"
          type={isOffline ? "text" : "email"}
          autoComplete={isOffline ? "username" : "email"}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder={isOffline ? "e.g. PK-2026-001" : "you@example.com"}
          className="h-11 w-full border border-ink/40 bg-white px-3 text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-brand-blue"
        />
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor="auth-pw" className="text-xs font-bold text-ink">
            Password
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-[11px] font-semibold text-brand-blue underline underline-offset-2"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <input
            id="auth-pw"
            type={showPw ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="h-11 w-full border border-ink/40 bg-white pl-3 pr-10 text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-brand-blue"
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={showPw ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-graphite hover:text-ink"
          >
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="border-l-4 border-red-pen bg-red-pen/10 p-2.5 text-xs font-semibold text-red-pen">
          {error}
        </p>
      )}
      {info && (
        <p className="border-l-4 border-brand-blue bg-brand-blue/10 p-2.5 text-xs font-semibold text-ink">
          {info}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex h-11 w-full items-center justify-center gap-2 border-2 border-ink bg-marigold text-sm font-bold text-ink shadow-[3px_3px_0_#061B3A] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        <KeyRound className="h-4 w-4" />
        {loading ? "Signing in…" : isOffline ? "Sign In with Student ID" : "Sign In"}
      </button>
    </form>
  );
}
