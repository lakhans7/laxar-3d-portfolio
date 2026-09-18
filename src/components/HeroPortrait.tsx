import { Code2 } from 'lucide-react';

export default function HeroPortrait() {
  return (
    <div className="relative w-full aspect-[4/5] select-none">
      <div
        className="absolute inset-0 rounded-[32px] blur-3xl opacity-40"
        style={{
          background:
            'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        }}
      />

      <div className="relative h-full rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0c0c0c] overflow-hidden shadow-2xl flex flex-col">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#D7E2EA]/10 flex-shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[#D7E2EA]/40 font-mono text-[10px] sm:text-xs truncate">
            laxar.dev
          </span>
        </div>

        <div className="relative flex-1 p-4 sm:p-5 font-mono text-[10px] sm:text-xs md:text-sm leading-relaxed overflow-hidden">
          <Code2
            className="absolute -right-4 -bottom-4 w-2/3 h-2/3 text-[#D7E2EA]/5"
            strokeWidth={1}
          />
          <div className="relative">
            <div>
              <span className="text-[#c586c0]">const</span>{' '}
              <span className="text-[#9cdcfe]">laxar</span> = () =&gt; {'{'}
            </div>
            <div className="pl-4">
              <span className="text-[#c586c0]">return</span>{' '}
              <span className="text-[#ce9178]">&lt;Website /&gt;</span>;
            </div>
            <div>{'}'}</div>
            <div className="mt-3 text-[#6a9955]">// building it, right now</div>
          </div>
        </div>
      </div>
    </div>
  );
}
