import Fireworks from '@/components/season/Fireworks';
import PartyDog from '@/components/season/PartyDog';
import LogoArt from '@/components/LogoArt';

/** Log-in, sign-up and password pages: the form on one side, the title and the Petixa logo on the other. */
export default function AuthShell({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-between night">
        <Fireworks />
        <div className="flex items-end justify-between gap-4 px-4 pt-7 sm:px-10 lg:block lg:pl-[max(1.5rem,calc((100vw-78rem)/2+1.5rem))] lg:pr-10 lg:pt-20">
          <div className="pb-7 lg:pb-10">
            <h1 className="max-w-[11ch] text-[clamp(2.5rem,5vw,4.75rem)] leading-[.98]">{title}</h1>
            <p className="mt-3 max-w-md text-xl font-medium leading-snug text-muted">{text}</p>
          </div>
        </div>
        <PartyDog className="mx-auto hidden w-64 lg:block"
          after={<div className="hidden pb-16 lg:block lg:pl-[max(1.5rem,calc((100vw-78rem)/2+1.5rem))]"><LogoArt tile className="block w-32" /></div>} />
      </div>
      <div className="grid place-items-center px-4 py-10 sm:px-6 lg:py-16"><div className="w-full max-w-md">{children}</div></div>
    </div>
  );
}
