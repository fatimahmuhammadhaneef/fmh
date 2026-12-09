"use client";

import { Printer } from "@/components/icons";
import { buttonClasses } from "@/components/ui";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClasses("secondary")}>
      <Printer size={18} /> Save as PDF
    </button>
  );
}
