"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useI18n();

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#0b0f1a]" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center"
        >
          <div className="flex justify-center">
            <Image
              src="/istvan-szechenyi.webp"
              alt={t.about.photoAlt}
              width={220}
              height={220}
              className="w-44 h-44 sm:w-56 sm:h-56 rounded-full object-cover object-top border border-slate-700/60"
            />
          </div>
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium rounded-full mb-4">
              {t.about.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-1">{t.about.name}</h2>
            <p className="text-cyan-400 text-sm mb-5">{t.about.role}</p>
            {t.about.paragraphs.map((p) => (
              <p key={p} className="text-gray-400 text-base leading-relaxed mb-3">
                {p}
              </p>
            ))}
            <a
              href="https://istvanszechenyi.uk/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 mt-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
            >
              {t.about.personalSite} <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
