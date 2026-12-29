import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Gallery | Prakash Kunj Education Institute",
  description:
    "Authentic classroom and learning photographs from Prakash Kunj Education Institute, Avantika, Rohini Sector-1, Delhi.",
  alternates: { canonical: "/gallery" },
  robots: { index: SITE_CONFIG.features.showGalleryInNav, follow: true },
};

export default function GalleryPage() {
  const items = SITE_CONFIG.galleryItems;

  return (
    <section className="min-h-[65vh] bg-cream py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-navy">Gallery</h1>

        {items.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-gold/40 bg-white p-10 text-center shadow-editorial">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky text-navy">
              <Camera className="h-7 w-7" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-navy">
              Real photographs coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              We do not display stock photographs as our classroom or students. This page stays
              hidden from navigation until authentic photos are added by{" "}
              {SITE_CONFIG.contactPerson}.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-navy px-6 text-sm font-semibold text-cream"
            >
              Visit or Contact Us
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-editorial"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.captionEn}
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 text-sm font-medium text-navy">
                  {item.captionEn}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
