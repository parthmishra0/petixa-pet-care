import Link from 'next/link';
import { ShieldCheck, ClipboardCheck, UserCheck, GraduationCap } from 'lucide-react';

const ICONS = [ClipboardCheck, ShieldCheck, UserCheck, GraduationCap];

/** Explain the complete vetting process without requiring interaction or scroll animation. */
export default function VettingWrap({ title, text, items }: { logo?: React.ReactNode; title: string; text: string; items: Array<{ title: string; text: string }> }) {
  return (
    <div className="rounded-[2rem] bg-[#FFF8F3] p-5 sm:p-8 lg:p-12">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><h2 className="max-w-2xl text-3xl leading-tight sm:text-5xl">{title}</h2><p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{text}</p></div>
        <Link href="/how-it-works#standards" className="btn-outline">Our safety standards</Link>
      </div>
      <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s,i) => {
          const Icon = ICONS[i] ?? ShieldCheck;
          return <li key={s.title} className="rounded-2xl border border-line bg-white p-5">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-walk-soft text-walk"><Icon className="h-6 w-6" aria-hidden /></span>
            <h3 className="mt-4 text-xl leading-tight">{s.title}</h3><p className="mt-2 text-base leading-relaxed text-muted">{s.text}</p>
          </li>;
        })}
      </ol>
    </div>
  );
}
