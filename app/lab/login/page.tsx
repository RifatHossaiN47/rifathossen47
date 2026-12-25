"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import { ADMIN_UID } from "@/lib/firebase";

export default function LabLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const [{ getFirebaseAuth }, { signInWithEmailAndPassword, signOut }] = await Promise.all([
        import("@/lib/firebase"),
        import("firebase/auth"),
      ]);
      const auth = getFirebaseAuth();
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);

      if (cred.user.uid !== ADMIN_UID) {
        await signOut(auth);
        setError("Access restricted to authorized administrator UID.");
        setIsLoading(false);
        return;
      }

      router.push("/lab/dashboard");
    } catch {
      setError("Invalid email or password. Authentication rejected.");
      setIsLoading(false);
    }
  }

  return (
    <div className="hero-grid-bg flex min-h-screen flex-col justify-between text-white">
      <div className="mx-auto w-full max-w-5xl px-5 pt-6 sm:px-8">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </Link>
      </div>

      <main id="main-content" className="mx-auto my-auto w-full max-w-md px-5 py-12">
        <div className="rounded-2xl border border-white/15 bg-[#111520]/95 p-7 shadow-2xl sm:p-9">
          <div className="border-b border-white/10 pb-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              Rifat&apos;s Lab CMS
            </h1>
            <p className="mt-1 text-xs font-medium text-slate-400">
              Firebase Author Administration
            </p>
          </div>

          {error ? (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/15 p-3 text-xs font-medium text-red-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}

          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="lab-email"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Admin Email
              </label>
              <input
                id="lab-email"
                name="email"
                type="email"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rifat8851@gmail.com"
                className="min-h-[48px] w-full rounded-lg border border-white/20 bg-[#090B10] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="lab-password"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="lab-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  enterKeyHint="done"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="min-h-[48px] w-full rounded-lg border border-white/20 bg-[#090B10] py-2 pr-12 pl-3.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-slate-400 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[48px] w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500 disabled:opacity-60"
            >
              {isLoading ? "Authenticating..." : "Sign In"}
            </button>
          </form>
        </div>
      </main>

      <div className="mx-auto w-full max-w-5xl px-5 pb-6 text-center text-xs text-slate-400">
        Firebase Auth &middot; Protected CMS Workspace
      </div>
    </div>
  );
}
