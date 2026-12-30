import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type SourceLineProps = {
  code: string;
  line?: string;
  highlight?: string;
};

type ConsoleErrorProps = Partial<SourceLineProps> & {
  children: ReactNode;
};

export function ConsoleError({ children, code, line, highlight }: ConsoleErrorProps) {
  return (
    <div
      className={cn(
        'not-prose my-6 flex gap-3 rounded-xl border border-[#f9d0cd] bg-[#fcebeb] px-4 py-3 sm:px-5 sm:not-in-[aside]:-mx-8',
        'font-code text-[15px] leading-normal text-[#8c1d18] shadow-code-block',
        'dark:border-[#5c2b29] dark:bg-[#4e3534] dark:text-[#f9dedc]',
      )}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[calc((1lh-1rem)/2)] size-4 shrink-0">
        <circle cx="8" cy="8" r="7" className="fill-[#dc362e] dark:fill-[#e46962]" />
        <path
          d="m5.5 5.5 5 5m0-5-5 5"
          className="stroke-white dark:stroke-[#4e3534]"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="min-w-0 wrap-anywhere">
        <span className="sr-only">Error: </span>
        {children}
        {code && <SourceLine code={code} line={line} highlight={highlight} />}
      </div>
    </div>
  );
}

function SourceLine({ code, line = '', highlight = '' }: SourceLineProps) {
  const gutter = line && `${line} `;
  const highlightStart = highlight ? code.indexOf(highlight) : -1;

  return (
    <pre
      tabIndex={0}
      className="mt-3 overflow-x-auto font-code [font-variant-ligatures:none] focus-visible:outline-2 focus-visible:outline-current"
    >
      <span className="opacity-70">{gutter}</span>
      {code}
      {highlightStart >= 0 && (
        <span aria-hidden="true" className="-mt-2.5 block text-[#dc362e] select-none dark:text-[#e46962]">
          {' '.repeat(gutter.length + highlightStart) + '~'.repeat(highlight.length)}
        </span>
      )}
    </pre>
  );
}
