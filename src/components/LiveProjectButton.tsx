import { ArrowUpRight } from 'lucide-react';

export default function LiveProjectButton({ className }: { className?: string }) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className ?? ''}`}
    >
      Live Project
      <ArrowUpRight size={18} strokeWidth={2} />
    </button>
  );
}
