import Link from 'next/link';
import { Download, ShieldCheck, Info } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Pagri from '@/components/pagri/Pagri';
import StepList from '@/components/StepList';
import { pageMeta } from '@/lib/seo';
import { ANDROID_APP } from '@/lib/app';

export const generateMetadata = () =>
  pageMeta({ title: 'Get the Petixa app for Android', description: 'Download the Petixa Pet Care app for Android phones. Ask for a sitter, walker or on-call vet and play Petixa Pet Squad, all from your home screen.', path: '/app' });

const STEPS = [
  { title: 'Download the app', text: 'Tap the download button. Your phone saves Petixa.apk to Downloads.' },
  { title: 'Allow the install', text: 'Open the file. Android asks you to allow installs from your browser: tap Settings, turn it on, go back and tap Install.' },
  { title: 'Open Petixa and log in', text: 'Find Petixa on your home screen and log in with the same account you use on petixa.in.' },
];

export default function AppPage() {
  return (
    <>
      <PageHero title="Petixa, right on your home screen" color="#CF2B1A"
        text="The same Petixa you use on the web, opening full screen like any other app. Ask for a sitter, walker or on-call vet, follow your requests and play Petixa Pet Squad."
        aside={<Pagri color="#4A0E14" wraps={4} className="mx-auto hidden w-72 lg:-mb-24 lg:block" />}>
        <a href={ANDROID_APP.href} download="Petixa.apk" className="btn btn-lg bg-white text-ink hover:bg-white/90 focus-visible:ring-white mt-8"><Download className="h-5 w-5" aria-hidden />Download for Android</a>
        <p className="mt-4">Version {ANDROID_APP.version}, {ANDROID_APP.size}, for Android 5 or newer</p>
      </PageHero>
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:py-20">
        <div>
          <h2 className="text-4xl leading-none sm:text-5xl">Install in 3 steps</h2>
          <StepList steps={STEPS.map((x) => [x.title, x.text] as const)} />
        </div>
        <div className="space-y-6 self-end text-lg leading-relaxed">
          <p className="flex items-start gap-3"><ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />Petixa isn&apos;t on the Google Play Store yet, so your phone may say the app is from an unknown source. That&apos;s expected for apps downloaded from a website.</p>
          <p className="flex items-start gap-3"><Info className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />On an iPhone? Open petixa.in in Safari, tap Share, then Add to Home Screen.</p>
          <p>Questions? <Link href="/contact" className="font-semibold text-brand underline underline-offset-4">Contact us</Link>.</p>
        </div>
      </div>
    </>
  );
}
