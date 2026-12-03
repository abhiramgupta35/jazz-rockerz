"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Phone,
  Baby,
  ChevronDown,
  Check,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { BRANCHES } from "@/lib/data/branches";
import { submitLead } from "@/lib/leadSubmission";
import { trackEvent } from "@/lib/analytics";

export const PROGRAM_OPTIONS = [
  "Bollywood Dance",
  "Hip Hop",
  "Bharatanatyam",
  "Ballet",
  "Gymnastics",
  "Bollywood Fitness (Adults)",
  "Zumba (Adults)",
  "Piano",
  "Keyboard",
  "Guitar",
  "Drums",
  "Western Violin",
  "Western Vocal",
  "Carnatic Vocal",
  "Fine Arts",
  "Art and Craft",
];

interface FreeTrialFormProps {
  className?: string;
  defaultProgram?: string;
  defaultBranch?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export const FreeTrialForm: React.FC<FreeTrialFormProps> = ({
  className = "",
  defaultProgram = "",
  defaultBranch = "",
  onSuccess,
}) => {
  const router = useRouter();
  const [parentName, setParentName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [childAge, setChildAge] = useState("");
  const [interestedIn, setInterestedIn] = useState(defaultProgram || "");
  const [preferredBranch, setPreferredBranch] = useState(defaultBranch || "");
  const [isProgramDropdownOpen, setIsProgramDropdownOpen] = useState(false);
  const programDropdownRef = useRef<HTMLDivElement>(null);

  const [errors, setErrors] = useState<{
    parentName?: string;
    phoneNumber?: string;
    interestedIn?: string;
    preferredBranch?: string;
  }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  // Prefetch thank-you route so redirect after submit is instant
  useEffect(() => {
    router.prefetch("/thank-you/trial");
  }, [router]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        programDropdownRef.current &&
        !programDropdownRef.current.contains(e.target as Node)
      ) {
        setIsProgramDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync defaultProgram if prop updates
  useEffect(() => {
    if (defaultProgram) {
      setInterestedIn(defaultProgram);
    }
  }, [defaultProgram]);

  useEffect(() => {
    if (defaultBranch) {
      setPreferredBranch(defaultBranch);
    }
  }, [defaultBranch]);

  const validate = () => {
    const newErrors: {
      parentName?: string;
      phoneNumber?: string;
      interestedIn?: string;
      preferredBranch?: string;
    } = {};

    if (!parentName.trim() || parentName.trim().length < 2) {
      newErrors.parentName = "Please enter parent or guardian name";
    }

    const digitsOnly = phoneNumber.replace(/\D/g, "");
    if (!digitsOnly || digitsOnly.length < 7) {
      newErrors.phoneNumber = "Please enter a valid phone or WhatsApp number";
    }

    if (!interestedIn) {
      newErrors.interestedIn = "Please select a program";
    }

    if (!preferredBranch) {
      newErrors.preferredBranch = "Please select a branch location";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting || !validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const branchObj = BRANCHES.find((b) => b.id === preferredBranch);

    const result = await submitLead({
      formType: "Free Trial Booking",
      name: parentName,
      contact: phoneNumber,
      course: interestedIn,
      branch: branchObj ? branchObj.name : preferredBranch,
      age: childAge,
      honeypot,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error);
      if (result.fieldErrors) {
        setErrors((prev) => ({
          ...prev,
          parentName: result.fieldErrors?.name ?? prev.parentName,
          phoneNumber: result.fieldErrors?.contact ?? prev.phoneNumber,
        }));
      }
      return;
    }

    setIsSubmitted(true);

    trackEvent("form_submission", {
      form_name: "free_trial",
      program: interestedIn,
      branch: preferredBranch,
    });

    onSuccess?.();

    const params = new URLSearchParams();
    if (parentName.trim()) params.set("name", parentName.trim());
    if (interestedIn.trim()) params.set("program", interestedIn.trim());
    const resolvedBranch = branchObj ? branchObj.name : preferredBranch.trim();
    if (resolvedBranch) params.set("branch", resolvedBranch);
    router.push(`/thank-you/trial?${params.toString()}`);
  };

  return (
    <div className={`bg-white rounded-[1.5rem] overflow-hidden shadow-2xl ${className}`}>
      {/* Brand Header */}
      <div className="bg-[#E31E24] px-6 py-7 sm:py-8 text-center text-white relative">
        <h3 className="text-2xl sm:text-[1.75rem] font-black tracking-tight mb-1">
          Book a FREE Trial Class
        </h3>
        <p className="text-xs sm:text-[14px] font-semibold text-white/90 tracking-wide uppercase">
          Limited Seats • Instant WhatsApp Confirmation
        </p>
      </div>

      {/* Form Body or Success State */}
      {isSubmitted ? (
        <div className="p-6 md:p-8 text-center space-y-4" role="status" aria-live="polite">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <h4 className="text-xl font-black text-gray-900">
            Booking Request Received!
          </h4>

          <p className="text-sm text-gray-600 leading-relaxed">
            Thank you, <span className="font-bold text-gray-900">{parentName}</span>! Your details have been submitted successfully. Our team will contact you shortly.
          </p>

          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setSubmitError(null);
              setParentName("");
              setPhoneNumber("");
              setChildAge("");
              setInterestedIn("");
              setPreferredBranch("");
            }}
            className="text-xs text-gray-500 hover:text-[#E31E24] font-semibold underline transition-colors pt-2"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="p-6 md:p-8 space-y-4">
          {/* Parent Name */}
          <div>
            <div className="relative">
              <input
                type="text"
                name="parentName"
                id="parentName"
                value={parentName}
                onChange={(e) => {
                  setParentName(e.target.value);
                  if (errors.parentName) setErrors((prev) => ({ ...prev, parentName: undefined }));
                }}
                placeholder="Parent Name *"
                aria-label="Parent Name"
                required
                className={`w-full pl-5 pr-12 py-3.5 rounded-xl border text-[15px] focus:outline-none text-gray-800 font-medium placeholder-gray-400 transition-colors ${
                  errors.parentName
                    ? "border-red-500 focus:border-red-600 bg-red-50/20"
                    : "border-gray-200 focus:border-[#E31E24]"
                }`}
              />
              <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            {errors.parentName && (
              <p className="text-red-500 text-xs mt-1 font-semibold pl-1">{errors.parentName}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <div className="relative">
              <input
                type="tel"
                name="phoneNumber"
                id="phoneNumber"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  if (errors.phoneNumber) setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                }}
                placeholder="Phone / WhatsApp Number *"
                aria-label="Phone or WhatsApp Number"
                required
                className={`w-full pl-5 pr-12 py-3.5 rounded-xl border text-[15px] focus:outline-none text-gray-800 font-medium placeholder-gray-400 transition-colors ${
                  errors.phoneNumber
                    ? "border-red-500 focus:border-red-600 bg-red-50/20"
                    : "border-gray-200 focus:border-[#E31E24]"
                }`}
              />
              <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            {errors.phoneNumber && (
              <p className="text-red-500 text-xs mt-1 font-semibold pl-1">{errors.phoneNumber}</p>
            )}
          </div>

          {/* Child's Age */}
          <div className="relative">
            <input
              type="text"
              name="childAge"
              id="childAge"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              placeholder="Child's Age (e.g. 5 years)"
              aria-label="Child's Age"
              className="w-full pl-5 pr-12 py-3.5 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:border-[#E31E24] text-gray-800 font-medium placeholder-gray-400"
            />
            <Baby className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>

          {/* Interested In */}
          <div>
            <div className="relative" ref={programDropdownRef}>
              <button
                type="button"
                onClick={() => setIsProgramDropdownOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isProgramDropdownOpen}
                aria-label="Select Program"
                className={`w-full pl-5 pr-12 py-3.5 rounded-xl border text-[15px] bg-white text-left flex items-center justify-between transition-colors cursor-pointer select-none ${
                  !interestedIn ? "text-gray-400 font-normal" : "text-gray-800 font-medium"
                } ${
                  errors.interestedIn
                    ? "border-red-500 focus:border-red-600 bg-red-50/20"
                    : isProgramDropdownOpen
                    ? "border-[#E31E24] ring-2 ring-[#E31E24]/10"
                    : "border-gray-200 hover:border-gray-300 focus:border-[#E31E24]"
                }`}
              >
                <span className="truncate">{interestedIn || "Select Program *"}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 shrink-0 ${
                    isProgramDropdownOpen ? "rotate-180 text-[#E31E24]" : ""
                  }`}
                />
              </button>

              {/* Scrollable Dropdown Menu with Scrollbar */}
              {isProgramDropdownOpen && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl border border-gray-200 shadow-xl z-30 max-h-56 overflow-y-auto divide-y divide-gray-50 py-1 custom-scrollbar"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "#CBD5E1 #F8FAFC",
                  }}
                >
                  {PROGRAM_OPTIONS.map((program) => {
                    const isSelected = interestedIn === program;
                    return (
                      <div
                        key={program}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setInterestedIn(program);
                          setIsProgramDropdownOpen(false);
                          if (errors.interestedIn) {
                            setErrors((prev) => ({ ...prev, interestedIn: undefined }));
                          }
                        }}
                        className={`px-4 py-2.5 text-[14px] cursor-pointer flex items-center justify-between transition-colors ${
                          isSelected
                            ? "bg-red-50 text-[#E31E24] font-bold"
                            : "text-gray-700 hover:bg-gray-50 hover:text-[#E31E24]"
                        }`}
                      >
                        <span>{program}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#E31E24] shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            {errors.interestedIn && (
              <p className="text-red-500 text-xs mt-1 font-semibold pl-1">{errors.interestedIn}</p>
            )}
          </div>

          {/* Preferred Branch */}
          <div>
            <div className="relative">
              <select
                value={preferredBranch}
                onChange={(e) => {
                  setPreferredBranch(e.target.value);
                  if (errors.preferredBranch) setErrors((prev) => ({ ...prev, preferredBranch: undefined }));
                }}
                aria-label="Preferred Branch"
                className={`w-full pl-5 pr-12 py-3.5 rounded-xl border text-[15px] appearance-none bg-white focus:outline-none transition-colors cursor-pointer ${
                  !preferredBranch ? "text-gray-400 font-normal" : "text-gray-800 font-medium"
                } ${
                  errors.preferredBranch
                    ? "border-red-500 focus:border-red-600 bg-red-50/20"
                    : "border-gray-200 focus:border-[#E31E24]"
                }`}
              >
                <option value="" className="text-gray-400">
                  Select Preferred Branch *
                </option>
                {BRANCHES.map((branch) => (
                  <option key={branch.id} value={branch.id} className="text-gray-800">
                    {branch.name}
                  </option>
                ))}
              </select>
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            {errors.preferredBranch && (
              <p className="text-red-500 text-xs mt-1 font-semibold pl-1">{errors.preferredBranch}</p>
            )}
          </div>

          {/* Honeypot spam trap — hidden from people and assistive tech */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="trial-website">Website</label>
            <input
              id="trial-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {submitError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs leading-relaxed flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="w-full bg-[#E31E24] hover:bg-[#C91A1F] active:scale-[0.98] text-white py-4 rounded-xl font-black text-[15px] tracking-wider uppercase transition-all shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>SUBMITTING...</span>
                </>
              ) : (
                <>
                  <span>BOOK FREE TRIAL</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Trust Badge */}
          <div className="flex items-center justify-center gap-2 pt-2 text-center">
            <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs font-bold text-gray-700">
              Details forwarded to WhatsApp admissions instantly
            </span>
          </div>
        </form>
      )}
    </div>
  );
};
