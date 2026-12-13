import { pageMeta } from '@/lib/seo';
export const generateMetadata = () => pageMeta({ title: 'Terms of service', description: 'The terms for using Petixa Pet Care to book walks, stays, grooming and events.', path: '/terms' });

const S = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <section className="mt-8">
    <h2 className="text-xl font-semibold">{t}</h2>
    <div className="mt-2 space-y-3 leading-relaxed text-gray-700">{children}</div>
  </section>
);

export default function Terms() {
  return (
    <div className="container-page max-w-3xl py-14">
      <h1 className="text-4xl font-semibold tracking-tight">Terms of service</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: 9 December 2026</p>
      <p className="mt-6 leading-relaxed text-gray-700">By creating an account or booking a service you agree to these terms.</p>
      <S t="The service">
        <p>Petixa connects pet parents with partners who have been vetted and trained by Petixa, and organises community pet events and the Aasra Ghar foster programme. Services are offered neighbourhood by neighbourhood, wherever approved partners are available near the pet parent’s home.</p>
      </S>
      <S t="Your account">
        <p>Give accurate information and keep your password safe. You are responsible for activity on your account. You must be at least 18 years old to book.</p>
      </S>
      <S t="Your pet">
        <p>Tell us truthfully about your pet’s health, vaccinations and behaviour, including any history of biting or aggression. Vaccinations should be current for boarding and events. We may decline or end a booking if a pet’s information was inaccurate or if continuing would put the pet, the partner or others at risk.</p>
      </S>
      <S t="Bookings and payment">
        <p>Prices are shown in Indian rupees at the time of booking. A booking is confirmed when payment is received or, for cash bookings, when our team confirms it. You can pay by UPI QR or in cash. Card payments through Razorpay will be added later.</p>
      </S>
      <S t="Cancellation and refunds">
        <p>You can cancel a booking that has not started from its page. If you have paid, contact us and we will review the refund. Refunds for a service that a partner could not deliver are made in full.</p>
      </S>
      <S t="Care and responsibility">
        <p>Our partners are trained to look after your pet with care. If your pet is hurt or falls ill during a booking, the partner will contact you and, where needed, a local vet. Reasonable veterinary costs in an emergency are the pet parent’s responsibility. Petixa is responsible for losses caused by our own negligence, to the extent allowed by law.</p>
      </S>
      <S t="Aasra Ghar">
        <p>Applying to foster or adopt does not guarantee placement. Our team reviews each application and may ask for a home visit. Foster and adoption decisions are made in the best interest of the animal.</p>
      </S>
      <S t="Acceptable use">
        <p>Do not misuse the platform, impersonate others, upload unlawful content, or attempt to access data that is not yours.</p>
      </S>
      <S t="Changes and governing law">
        <p>We may update these terms and will post the new date above. These terms are governed by the laws of India.</p>
      </S>
    </div>
  );
}
