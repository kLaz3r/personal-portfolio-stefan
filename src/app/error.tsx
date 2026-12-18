"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 pt-24 pb-16">
      <div className="max-w-md text-center">
        <h1 className="mb-4 font-montserrat text-4xl font-bold text-brand-text">
          Something went wrong
        </h1>
        <p className="mb-6 text-text-secondary">
          An unexpected error occurred while loading this page. You can try
          again or return to the home page.
        </p>
        <button type="button" onClick={reset} className="btn-primary">
          Try again
        </button>
      </div>
    </div>
  );
}
