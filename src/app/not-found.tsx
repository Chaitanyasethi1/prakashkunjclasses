import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] bg-[#F4F7FC] py-20">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand-blue">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold text-ink">Page not found</h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-blue"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
