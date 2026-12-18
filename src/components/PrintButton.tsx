"use client";

import { Printer } from "lucide-react";

const PrintButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-primary no-print px-5 py-2.5 text-sm"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print / Save as PDF
    </button>
  );
};

export default PrintButton;
