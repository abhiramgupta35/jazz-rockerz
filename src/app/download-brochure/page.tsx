import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BrochureThankYouContent } from "@/components/thank-you/BrochureThankYouContent";

export const metadata: Metadata = {
  title: "Thank You — Download Brochure | jazzrockers",
  description:
    "Thank you for downloading the jazzrockers Performing Arts Academy program brochure.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DownloadBrochurePage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <BrochureThankYouContent />
    </Suspense>
  );
}
