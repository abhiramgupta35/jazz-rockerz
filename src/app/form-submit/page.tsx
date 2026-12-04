import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TrialThankYouContent } from "@/components/thank-you/TrialThankYouContent";

export const metadata: Metadata = {
  title: "Thank You — Form Submitted | jazzrockers",
  description:
    "Your free trial class request at jazzrockers Performing Arts Academy has been received.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function FormSubmitPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <TrialThankYouContent />
    </Suspense>
  );
}
