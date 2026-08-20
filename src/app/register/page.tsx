"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Shield, Lock, Mail, User, ArrowRight, AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRegisteredSuccess, setIsRegisteredSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!username.trim() || !email.trim() || !password) {
      setErrorMessage("Please complete all registration fields.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);
    const supabase = createClient();

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: username.trim(),
            display_name: username.trim(),
          },
        },
      });

      if (error) {
        if (error.message.includes("User already registered")) {
          setErrorMessage("An account with this email address already exists. Please login instead.");
        } else {
          setErrorMessage(error.message);
        }
      } else if (data.user) {
        if (data.session) {
          router.push("/dashboard");
          router.refresh();
        } else {
          setIsRegisteredSuccess(true);
        }
      }
    } catch {
      setErrorMessage("An unexpected network error occurred during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 cyber-grid relative font-mono">
      <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-arena-card border border-arena-border relative overflow-hidden shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-arena-bg border border-arena-lime/50 flex items-center justify-center text-arena-lime mx-auto shadow-neon-lime-sm">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-arena-lime tracking-wider uppercase">
            OPERATIVE REGISTRATION
          </h1>
          <p className="text-xs text-zinc-400">
            Create your HackArena operative profile to begin challenges & labs
          </p>
        </div>

        {isRegisteredSuccess ? (
          <div className="p-5 rounded-xl bg-lime-950/30 border border-lime-800/80 text-lime-300 text-xs space-y-3 font-mono text-center">
            <CheckCircle2 className="w-8 h-8 text-arena-lime mx-auto" />
            <div className="font-bold text-sm text-arena-lime">REGISTRATION SUCCESSFUL!</div>
            <p className="text-zinc-300 leading-relaxed">
              We have sent a verification email to <span className="text-white font-bold">{email}</span>. Please check your inbox and confirm your email address to complete activation.
            </p>
            <Link href="/login" className="inline-block pt-2">
              <button className="px-5 py-2 rounded-lg bg-arena-lime text-black font-bold text-xs hover:bg-arena-lime-hover shadow-neon-lime">
                Proceed to Login
              </button>
            </Link>
          </div>
        ) : (
          <>
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-800/80 text-red-300 text-xs flex items-start gap-2 leading-relaxed" id="register-error-alert">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="reg-username" className="block text-xs text-zinc-400">
                  Operative Handle / Username:
                </label>
                <div className="relative">
                  <input
                    id="reg-username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="0x_Operative"
                    className="w-full bg-arena-bg border border-arena-border pl-10 pr-3.5 py-2.5 rounded-lg text-xs text-arena-text placeholder:text-zinc-600 focus:outline-none focus:border-arena-lime"
                  />
                  <User className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-email" className="block text-xs text-zinc-400">
                  Email Address:
                </label>
                <div className="relative">
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operative@hackarena.io"
                    className="w-full bg-arena-bg border border-arena-border pl-10 pr-3.5 py-2.5 rounded-lg text-xs text-arena-text placeholder:text-zinc-600 focus:outline-none focus:border-arena-lime"
                  />
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-password" className="block text-xs text-zinc-400">
                  Password (min 6 characters):
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-arena-bg border border-arena-border pl-10 pr-3.5 py-2.5 rounded-lg text-xs text-arena-text placeholder:text-zinc-600 focus:outline-none focus:border-arena-lime"
                  />
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                id="btn-register-submit"
                className="w-full py-3 px-4 rounded-xl bg-arena-lime text-black font-extrabold text-xs tracking-wide hover:bg-arena-lime-hover shadow-neon-lime transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>CREATING ACCOUNT...</span>
                  </>
                ) : (
                  <>
                    <span>REGISTER OPERATIVE</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center text-xs text-zinc-400 pt-2 border-t border-arena-border/60">
              Already have an account?{" "}
              <Link href="/login" className="text-arena-lime font-bold hover:underline">
                Operative Login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
