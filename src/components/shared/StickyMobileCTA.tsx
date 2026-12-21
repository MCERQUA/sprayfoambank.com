import Link from "next/link";
import { Calculator } from "lucide-react";

/**
 * Mobile-only sticky bottom bar. Direct links to /contact and the cost calculator — no modal, no confirmation step.
 */
export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-primary shadow-[0_-4px_16px_rgba(0,0,0,0.15)] flex">
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 py-4 text-center text-primary-foreground font-bold cursor-pointer"
      >
        <Calculator className="w-4 h-4" />
        Contact
      </Link>
      <Link
        href="/topics/cost-calculator"
        className="flex-1 flex items-center justify-center gap-2 py-4 text-center text-primary-foreground font-bold border-l border-white/25 cursor-pointer"
      >
        <Calculator className="w-4 h-4" />
        Cost Calculator
      </Link>
    </div>
  );
}
