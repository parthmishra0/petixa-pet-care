import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
export const generateMetadata = () =>
  pageMeta({ title: 'Delete your Petixa account', description: 'How to delete your Petixa account and data, from the app or by email.', path: '/delete-account' });

const S = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <section className="mt-8">
    <h2 className="text-xl font-semibold">{t}</h2>
    <div className="mt-2 space-y-3 leading-relaxed text-gray-700">{children}</div>
  </section>
);

export default function DeleteAccount() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="text-4xl font-semibold tracking-tight">Delete your Petixa account</h1>
      <p className="mt-6 leading-relaxed text-gray-700">
        This page explains how to delete your account with Petixa Pet Care, used by the Petixa app and this website, and what happens to your data.
      </p>
      <S t="In the Petixa app">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Open the Petixa app and sign in.</li>
          <li>Go to the <strong>Me</strong> tab.</li>
          <li>Scroll down and tap <strong>Delete my account</strong>.</li>
          <li>Tick the confirmation box and tap <strong>Delete my account</strong>.</li>
        </ol>
        <p>Your account is deleted straight away and you are signed out on every device. If you have an upcoming booking, cancel it first or wait until it is completed.</p>
      </S>
      <S t="Without the app">
        <p>
          Email <a className="underline" href="mailto:support@petixa.in?subject=Delete%20my%20Petixa%20account">support@petixa.in</a> from the email address on your account, with the subject “Delete my Petixa account”. We delete it within 30 days and reply to confirm.
        </p>
      </S>
      <S t="What we delete">
        <p>Your profile (name, email, mobile number, photo and saved location), your pets and their photos, your notifications, your foster requests, and the text of messages you sent in booking chats.</p>
      </S>
      <S t="What we keep, and for how long">
        <p>
          If you paid for bookings, we keep those booking and payment records, with your name and contact details removed, for as long as Indian tax and accounting law requires. We keep a record that the account was deleted. Nothing else is kept.
        </p>
      </S>
      <p className="mt-10 text-sm text-gray-500">
        See our <Link className="underline" href="/privacy">privacy policy</Link> for more about how we handle your data.
      </p>
    </div>
  );
}
