import { pageMeta } from '@/lib/seo';
export const generateMetadata = () => pageMeta({ title: 'Privacy policy', description: 'How Petixa collects, uses and protects your personal information.', path: '/privacy' });

const S = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <section className="mt-8">
    <h2 className="text-xl font-semibold">{t}</h2>
    <div className="mt-2 space-y-3 leading-relaxed text-gray-700">{children}</div>
  </section>
);

export default function Privacy() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="text-4xl font-semibold tracking-tight">Privacy policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: 25 December 2026</p>
      <p className="mt-6 leading-relaxed text-gray-700">
        Petixa Pet Care (“Petixa”, “we”) runs a website and an Android app where pet parents book care from trained partners and where we manage the Aasra Ghar rescue foster programme. This policy explains what we collect, why, and the choices you have.
      </p>
      <S t="What we collect">
        <p>Account details: your name, email, mobile number, city and password (stored securely, never in plain text).</p>
        <p>Pet details: name, species, breed, age, weight, vaccination status, temperament, diet and medical notes, and any photo you upload.</p>
        <p>Booking details: services booked, address for the visit, special instructions, payment method and reference, and the check-in notes and photos your partner records.</p>
        <p>Foster and adoption applications: home type and the experience you describe.</p>
        <p>Shop orders: the products you buy, your delivery name, phone and address, and the payment reference from Razorpay.</p>
        <p>Location: if you allow it, your phone’s location, used only to show care near you. You can enter a pincode instead.</p>
        <p>Messages and reviews: chats with your partner about a booking, star ratings and comments you post, and any problem you report.</p>
        <p>Partners also share identity and address verification documents with our team during onboarding.</p>
      </S>
      <S t="How we use it">
        <p>To run your bookings, assign a partner, send you updates, take payment, and show you receipts. To review foster applications. To keep the platform safe and to meet our legal and tax obligations.</p>
      </S>
      <S t="Who can see it">
        <p>Your partner sees your pet’s profile, your address and your instructions only for bookings assigned to them. Your city host sees bookings in your city. Petixa administrators can see platform data to support you and to operate the service. We do not sell your personal information.</p>
      </S>
      <S t="Service providers">
        <p>We use Supabase for our database, sign-in and file storage, Vercel for hosting, and Razorpay for card and UPI payments. If switched on, we also use Resend for email and the WhatsApp Business platform for booking messages. These providers process data only to deliver their service to us.</p>
      </S>
      <S t="Website analytics">
        <p>We may use Google Analytics to count visits, sent forms and taps on our WhatsApp, call and email links, so we can improve the site. It uses cookies and receives your device type, approximate location and the pages you open. We remove what you type, such as your area or PIN code, from the page address before it is sent, and we do not use it for advertising. You can block it with your browser’s cookie settings or <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Google’s opt-out tool</a>.</p>
      </S>
      <S t="Photos">
        <p>Proof photos from a visit are stored privately and are visible only to you, the assigned partner, the city host and Petixa administrators.</p>
      </S>
      <S t="The Petixa app">
        <p>The app asks for these phone permissions only when you use the feature: location (care near you), photos and camera (pet and profile photos, partner visit updates, foster home photos), and notifications (reminders). The app never records audio.</p>
        <p>Daily care ticks, meal plan settings, favourites and reminders are stored only on your phone. Reminders are scheduled on your phone and are not sent through our servers.</p>
        <p>The app has no ads and no third-party analytics or tracking.</p>
      </S>
      <S t="Your choices">
        <p>You can edit your profile and your pets at any time. You can delete your account in the app (Me, then Delete my account), or by writing to support@petixa.in from your registered email. See <a className="underline" href="/delete-account">how to delete your account</a> for what is removed and what we must keep. To export your data, write to us and we will respond within 30 days.</p>
      </S>
      <S t="Contact">
        <p>For anything about your privacy, email support@petixa.in or contact the Petixa team on WhatsApp at +91 99826 19231.</p>
      </S>
    </div>
  );
}
