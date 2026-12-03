"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Download,
  FileText,
  Sparkles,
  ArrowLeft,
  Calendar,
} from "lucide-react";
import { useModal } from "@/context/ModalContext";

export const BrochureThankYouContent: React.FC = () => {
  const searchParams = useSearchParams();
  const name = searchParams.get("name")?.trim() || "";
  const { openModal } = useModal();

  return (
    <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-br from-[#1c2357] via-[#242c6f] to-[#171c47] rounded-3xl shadow-2xl border border-white/15 overflow-hidden text-white relative">
          {/* Ambient glow */}
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-[#E31E24]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-[#3A46A6]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 p-6 sm:p-10 md:p-12">
            {/* Top Header */}
            <div className="text-center max-w-xl mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-red-200 uppercase tracking-wider mb-3">
                <FileText className="w-3.5 h-3.5" />
                Program Brochure Ready
              </span>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {name ? `Thank You, ${name}!` : "Your Brochure is Ready!"}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-gray-200 leading-relaxed">
                Your details have been submitted and your{" "}
                <span className="font-semibold text-white">jazzrockers Program Brochure (PDF)</span>{" "}
                download has started. Our team will contact you shortly.
              </p>
            </div>

            {/* White Action Card */}
            <div className="mt-8 bg-white text-gray-900 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Need the file again?
                  </p>
                  <p className="text-base font-extrabold text-[#1F265E] mt-0.5">
                    jazzrockers Course &amp; Fee Guide (PDF)
                  </p>
                </div>

                <a
                  href="/JazzRockers_Brochure.pdf"
                  download="JazzRockers_Brochure.pdf"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E31E24] hover:bg-[#C91A1F] text-white font-bold text-sm shadow-primary transition-all shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Again</span>
                </a>
              </div>

              {/* Brochure Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-gray-700">
                <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                  <Sparkles className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                  <span className="font-medium">20+ Dance, Music &amp; Fine Arts Programs</span>
                </div>
                <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                  <Sparkles className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                  <span className="font-medium">Age-Wise Batches &amp; Class Timings</span>
                </div>
                <div className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                  <Sparkles className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                  <span className="font-medium">Fee Packages &amp; 4 Dubai Studios</span>
                </div>
              </div>

              {/* Next Step CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2B3582] hover:bg-[#1F265E] text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Free Trial Class</span>
                </button>

                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-sm transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
