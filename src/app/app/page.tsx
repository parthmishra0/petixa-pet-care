import Link from 'next/link';
import { Download, Smartphone, ShieldCheck, Info } from 'lucide-react';
import { SoftDecor, Sparkle } from '@/components/art';
import { Eyebrow } from '@/components/sections';
import { pageMeta } from '@/lib/seo';
import { ANDROID_APP } from '@/lib/app';

export const generateMetadata = () =>
  pageMeta({ title: 'Get the Petixa app for Android', description: 'Download the Petixa Pet Care app for Android phones. Ask for a sitter, walker or on-call vet and play Petixa Pet Squad, all from your home screen.', path: '/app' });

const STEPS = [
  { title: 'Download the app', text: 'Tap the button above. Your phone saves Petixa.apk to Downloads.' },
  { title: 'Allow the install', text: 'Open the file. Android asks you to allow installs from your browser: tap Settings, turn it on, go back and tap Install.' },
  { title: 'Open Petixa and log in', text: 'Find Petixa on your home screen and log in with the same account you use on petixa.in.' },
];

export default function AppPage() {
  return (
    <section className="relative isolate overflow-x-clip">
      <SoftDecor />
      <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Petixa for Android</Eyebrow>
          <h1 className="mt-3 max-w-lg font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Petixa, right on your{' '}
            <span className="relative inline-block text-brand">home screen.<Sparkle className="absolute -right-5 -top-3 h-5 w-5 text-brand/60" /></span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">
            The same Petixa you use on the web, opening full screen like any other app. Ask for a sitter, walker or on-call vet, follow your requests and play Petixa Pet Squad.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={ANDROID_APP.href} download="Petixa.apk" className="btn-primary btn-lg">
              <Download className="h-5 w-5" aria-hidden />Download for Android
            </a>
            <span className="text-sm text-ink/55">Version {ANDROID_APP.version} · {ANDROID_APP.size} · Android 5 or newer</span>
          </div>
          <p className="mt-5 flex max-w-md items-start gap-2 text-sm leading-relaxed text-ink/70">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
            Petixa isn&apos;t on the Google Play Store yet, so your phone may say the app is from an unknown source. That&apos;s expected for apps downloaded from a website.
          </p>
        </div>

        <div className="card rounded-[2rem] p-6 sm:p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight"><Smartphone className="h-5 w-5 text-brand" aria-hidden />Install in 3 steps</h2>
          <ol className="mt-5 space-y-4">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="flex gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-ink/65">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="my-5 h-px bg-line" />
          <p className="flex items-start gap-2 text-sm leading-relaxed text-ink/65">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            On an iPhone? Open petixa.in in Safari, tap Share, then Add to Home Screen.
          </p>
          <p className="mt-3 text-sm text-ink/65">
            Questions? <Link href="/contact" className="font-semibold text-brand hover:underline">Contact us</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
