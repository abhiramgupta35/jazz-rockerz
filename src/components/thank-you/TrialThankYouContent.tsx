"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  CalendarCheck,
  MessageCircle,
  Sparkles,
  ArrowLeft,
  Phone,
  MapPin,
  Music,
} from "lucide-react";
import { JAZZROCKERS_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const TrialThankYouContent: React.FC = () => {
  const searchParams = useSearchParams();
  const name = searchParams.get("name")?.trim() || "";
  const program = searchParams.get("program")?.trim() || "";
  const branch = searchParams.get("branch")?.trim() || "";

  return (
    <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Top Brand Banner */}
          <div className="bg-gradient-to-r from-[#E31E24] via-[#d91b21] to-[#b81419] px-6 sm:px-10 py-10 text-center text-white relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-black/10 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-emerald-600 flex items-center justify-center shadow-lg mb-5">
                <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Free Trial Confirmed
              </span>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {name ? `Thank You, ${name}!` : "Thank You for Booking!"}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
                Your free trial class request has been received. Our admissions team will reach out shortly to confirm your session timing.
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-10 space-y-8">
            {/* Selected Details Summary */}
            {(program || branch) && (
              <div className="bg-[#F8F9FA] rounded-2xl p-4 sm:p-5 border border-gray-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Your Trial Request Details
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {program && (
                    <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100">
                      <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center shrink-0">
                        <Music className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-gray-400 uppercase">Program</p>
                        <p className="text-sm font-bold text-gray-900 truncate">{program}</p>
                      </div>
                    </div>
                  )}
                  {branch && (
                    <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 text-[#2B3582] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-gray-400 uppercase">Branch</p>
                        <p className="text-sm font-bold text-gray-900 truncate">{branch}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* What Happens Next */}
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#2B3582] mb-4">
                What Happens Next
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-gray-900">1. WhatsApp Update</p>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    You&apos;ll receive an instant confirmation message on WhatsApp.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-[#2B3582] flex items-center justify-center mb-3">
                    <CalendarCheck className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-gray-900">2. Slot Scheduling</p>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    Our branch coordinator matches your child&apos;s age with the best batch.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
                  <div className="w-9 h-9 rounded-xl bg-red-100 text-[#E31E24] flex items-center justify-center mb-3">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-gray-900">3. Experience the Studio</p>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    Visit our studio and enjoy your complimentary trial session!
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2B3582] hover:bg-[#1F265E] text-white font-bold text-sm transition-all shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>

              <a
                href={`tel:+${JAZZROCKERS_WHATSAPP_NUMBER}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-gray-200 hover:border-[#E31E24] hover:text-[#E31E24] text-gray-700 font-bold text-sm transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call +971 800 509</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
