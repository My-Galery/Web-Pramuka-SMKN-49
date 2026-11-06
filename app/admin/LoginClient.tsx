"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { Lock, MessageCircle } from "lucide-react";
import { loginAction, verifyOtpAction, type LoginState, type OtpState } from "./actions";

export default function LoginClient() {
  const [login, loginForm, loginPending] = useActionState<LoginState, FormData>(loginAction, {});
  const [otp, otpForm, otpPending] = useActionState<OtpState, FormData>(verifyOtpAction, {});
  const [closed, setClosed] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);
  const showOtp = login.step === "otp" && !closed && !otp.expired;

  useEffect(() => { if (showOtp) codeRef.current?.focus(); }, [showOtp]);

  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-16">
      <form action={loginForm} onSubmit={() => setClosed(false)} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-tint text-brand-deep"><Lock size={20} aria-hidden /></span>
        <h1 className="mt-4 text-2xl font-extrabold">Masuk admin</h1>
        <p className="mt-1 text-sm text-ink-soft">Khusus pengelola situs ambalan.</p>

        <label htmlFor="username" className="mt-6 block text-sm font-semibold">Username</label>
        <input id="username" name="username" autoComplete="username" required
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-deep" />
        <label htmlFor="password" className="mt-4 block text-sm font-semibold">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-deep" />

        {login.error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{login.error}</p>}
        {otp.expired && otp.error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{otp.error}</p>}

        <button disabled={loginPending} className="btn btn-primary mt-6 w-full disabled:opacity-60">
          {loginPending ? "Memeriksa…" : "Masuk"}
        </button>
      </form>

      {showOtp && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-labelledby="otp-title">
          <form action={otpForm} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-tint text-brand-deep"><MessageCircle size={20} aria-hidden /></span>
            <h2 id="otp-title" className="mt-4 text-xl font-extrabold">Masukkan token</h2>
            <p className="mt-1 text-sm text-ink-soft">Kode 6 angka sudah dikirim lewat WhatsApp ke {login.phone}. Berlaku 5 menit.</p>
            <label htmlFor="code" className="sr-only">Token</label>
            <input ref={codeRef} id="code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required
              className="mt-5 w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] focus:border-brand-deep" />
            {otp.error && !otp.expired && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{otp.error}</p>}
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={() => setClosed(true)} className="btn btn-soft flex-1">Batal</button>
              <button disabled={otpPending} className="btn btn-primary flex-1 disabled:opacity-60">{otpPending ? "Memeriksa…" : "Verifikasi"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
