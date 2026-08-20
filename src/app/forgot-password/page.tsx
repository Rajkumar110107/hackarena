"use client";

import React, { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Shield, Mail, ArrowRight, AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim()) {
      setErrorMessage("Please enter your registered email address.");
      return;
    }

    setIsLoading(true);
    const supabase = createClient();

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/login`,
      });

      if (error) {
        setErrorMessage(error.message);
      } else {
        setIsSuccess(true);
      }
    } catch {
      setErrorMessage("An unexpected network error occurred.");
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
            RESET PASSWORD
          </h1>
          <p className="text-xs text-zinc-400">
            Send password recovery link to your registered email
          </p>
        </div>

        {isSuccess ? (
          <div className="p-5 rounded-xl bg-lime-950/30 border border-lime-800/80 text-lime-300 text-xs space-y-3 font-mono text-center">
            <CheckCircle2 className="w-8 h-8 text-arena-lime mx-auto" />
            <div className="font-bold text-sm text-arena-lime">RECOVERY LINK SENT</div>
            <p className="text-zinc-300 leading-relaxed">
              If an account is associated with <span className="text-white font-bold">{email}</span>, a password reset link has been dispatched to your inbox.
            </p>
            <Link href="/login" className="inline-block pt-2">
              <button className="px-5 py-2 rounded-lg bg-arena-lime text-black font-bold text-xs hover:bg-arena-lime-hover shadow-neon-lime">
                Back to Login
              </button>
            </Link>
          </div>
        ) : (
          <>
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-800/80 text-red-300 text-xs flex items-start gap-2 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="reset-email" className="block text-xs text-zinc-400">
                  Registered Email Address:
                </label>
                <div className="relative">
                  <input
                    id="reset-email"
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

              <button
                type="submit"
                disabled={isLoading}
                id="btn-reset-password-submit"
                className="w-full py-3 px-4 rounded-xl bg-arena-lime text-black font-extrabold text-xs tracking-wide hover:bg-arena-lime-hover shadow-neon-lime transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>SENDING LINK...</span>
                  </>
                ) : (
                  <>
                    <span>SEND RECOVERY LINK</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center text-xs text-zinc-400 pt-2 border-t border-arena-border/60">
              Remembered your password?{" "}
              <Link href="/login" className="text-arena-lime font-bold hover:underline">
                Return to Login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
