import Pagri from '@/components/pagri/Pagri';

/** Log-in, sign-up and password pages: the form on one side, the Petixa dog on red on the other. */
export default function AuthShell({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-between overflow-hidden bg-logo text-white">
        <div className="flex items-end justify-between gap-4 px-4 pt-7 sm:px-10 lg:block lg:pl-[max(1.5rem,calc((100vw-78rem)/2+1.5rem))] lg:pr-10 lg:pt-20">
          <div className="pb-7 lg:pb-10">
            <h1 className="max-w-[11ch] text-[clamp(2.3rem,5.4vw,5rem)] leading-[.95]">{title}</h1>
            <p className="mt-3 max-w-md text-[1.2rem] font-bold leading-snug">{text}</p>
          </div>
          <Pagri color="#4A0E14" wraps={4} className="-mb-8 w-28 shrink-0 sm:w-36 lg:hidden" />
        </div>
        <Pagri color="#4A0E14" wraps={4} className="mx-auto -mb-20 hidden w-[24rem] lg:block" />
      </div>
      <div className="grid place-items-center px-4 py-10 sm:px-6 lg:py-16"><div className="w-full max-w-md">{children}</div></div>
    </div>
  );
}
