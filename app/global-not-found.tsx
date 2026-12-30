import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahdi-portfolio-cyan.vercel.app"),
  title: "404 — Page Not Found | Mahdi Mohebi Nia",
  description: "The requested resource could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen bg-navy-dark text-white antialiased flex items-center justify-center p-6">
        <main className="w-full max-w-md rounded-2xl border border-gold/25 bg-navy-light/30 backdrop-blur-xl p-8 text-center shadow-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-gold">
            Error 404
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-white tracking-tight">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            The requested route does not exist or has been moved.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              href="/en"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 px-5 py-2.5 text-sm font-bold text-navy-dark transition-transform hover:scale-[1.02]"
            >
              English Home
            </Link>
            <Link
              href="/fa"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-gold/30 bg-navy/70 px-5 py-2.5 text-sm font-semibold text-gold-light transition-colors hover:border-gold/60 hover:text-white"
            >
              صفحه اصلی فارسی
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
