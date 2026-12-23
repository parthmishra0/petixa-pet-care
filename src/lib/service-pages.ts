/**
 * The public page for each service, at /bengaluru/<slug>. These are the pages Google can list for searches such as
 * "dog walker in Bangalore", so they stay open without signing in.
 * Say only what Petixa does today: no partner numbers or reviews until they are real. Prices come from the services table (src/lib/prices.ts), never from here.
 */
export type ServicePage = {
  slug: string; name: string; metaTitle: string; description: string; h1: string; intro: string;
  /** Short text for cards that link here. */
  card: string;
  photo: string; photoAlt: string; tone: string;
  /** The request form, for services that have one. The others go to WhatsApp. */
  requestHref?: string;
  /** Finishes the WhatsApp message "Hi Petixa, I need ... in Bengaluru." */
  ask: string;
  goodFor: string[]; includedTitle: string; included: string[];
  tellUs: Array<[string, string]>;
  section: { title: string; paragraphs: string[] };
  faqs: Array<{ q: string; a: string }>;
  guides: string[]; related: string[];
};

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&h=900&q=75`;
const PRICE = { q: 'How much does it cost?', a: 'Where we have a starting price, it is on this page. The final price depends on your area, the dates, the length of each visit and what your pet needs. We confirm the full price with you before you book, so you can say no at that point.' };
const AREAS = { q: 'Which parts of Bengaluru do you cover?', a: 'Send us your area or PIN code and we check who is available near you. We are adding partners across the city one neighbourhood at a time, so ask before you fix your plans.' };
const SWAP = { q: 'What if my pet does not like the person?', a: 'Your pet meets the partner first, and you go ahead only if you are both comfortable. If it is not a good match, we look for someone else at no extra charge.' };

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'dog-walking', name: 'Dog walking', metaTitle: 'Dog Walker in Bangalore: Daily Dog Walking at Home',
    description: 'Need a dog walker in Bangalore? Petixa finds a vetted walker near you for daily, weekday or one-off walks. Meet them first and get photo updates.',
    h1: 'Dog walking in Bengaluru', card: 'Daily, weekday or one-off walks from your door.',
    intro: 'Long office hours, traffic and early meetings make regular walks hard. Tell us about your dog and your timings, and we look for a vetted walker near your home.',
    photo: photo('photo-1530700131180-d43d9b8cc41f'), photoAlt: 'A golden retriever on a leash walking beside a person', tone: 'bg-walk-soft',
    requestHref: '/find/dog-walking', ask: 'a dog walker',
    goodFor: ['Dogs left alone during office hours', 'Puppies who need short, frequent outings', 'Older dogs who need a slower pace', 'Weeks when you are unwell or travelling for work'],
    includedTitle: 'What a walk includes', included: ['A one-to-one walk of 30, 45 or 60 minutes', 'Pick-up and drop at your door', 'Leash on for the whole walk', 'Fresh water when your dog gets back', 'A photo and a short note after each walk'],
    tellUs: [['Your timings', 'Which days, how many walks a day, and morning, afternoon or evening.'], ['Your dog on a leash', 'Pulling, barking at other dogs, fear of traffic or lifts. It helps us choose the right walker.'], ['Your building', 'Visitor app, gate process and the pet area or lift your society prefers.']],
    section: { title: 'Is your dog getting enough walks?', paragraphs: ['Most healthy adult dogs do well with at least two outings a day. The right amount depends on age, breed and health, so check with your vet if your dog is very young, old or unwell.', 'Chewing, barking at every sound, pacing and accidents indoors can all be signs of boredom or too few toilet breaks. They can also have medical causes, so a sudden change is worth a vet visit.', 'In Bengaluru, early morning and after sunset are the most comfortable times from March to May. If the road is too hot for the back of your hand, it is too hot for paws.'] },
    faqs: [
      { q: 'Can I get the same dog walker every day?', a: 'Tell us you want one regular walker and we plan for that. We also agree with you what happens on days when that person is unwell or on leave.' },
      { q: 'Will my dog be walked with other dogs?', a: 'No. We arrange one-to-one walks, so the walker is watching only your dog.' },
      { q: 'Can someone walk my dog while I am at work?', a: 'Yes. You can ask for a midday walk on the days you need it. You agree on a safe way to hand over keys or entry after you have met the walker.' },
      PRICE, AREAS, SWAP,
    ],
    guides: ['dog-walker-pet-sitter-cost-bangalore', 'dog-walker-hsr-layout-haralur-bangalore', 'dog-walking-whitefield-brookefield-apartments', 'how-long-can-dog-be-left-alone'], related: ['pet-sitting', 'dog-training', 'pet-boarding'],
  },
  {
    slug: 'pet-sitting', name: 'Pet sitting', metaTitle: 'Pet Sitter in Bangalore: Pet Sitting at Your Home',
    description: 'Find a pet sitter in Bangalore who comes to your home. Drop-in visits or overnight stays, with feeding, walks, company and photo updates.',
    h1: 'Pet sitting at your home in Bengaluru', card: 'Drop-in visits or overnight stays at your place.',
    intro: 'Your pet keeps their own bed, food and routine while you are away. A vetted sitter visits during the day or stays overnight, and you get updates.',
    photo: photo('photo-1581888227599-779811939961'), photoAlt: 'A brown dog resting on a pet bed at home', tone: 'bg-sit-soft',
    requestHref: '/find/pet-sitting', ask: 'a pet sitter at home',
    goodFor: ['Trips, weddings and festival travel', 'Long workdays', 'Pets who find new places stressful', 'Homes with more than one pet'],
    includedTitle: 'What a sitter can do', included: ['Feed your pet on your schedule', 'Refill water and wash bowls', 'Walks and toilet breaks for dogs', 'Litter box cleaning for cats', 'Play and company', 'Medicines, when you share written instructions', 'Photo updates'],
    tellUs: [['Your dates', 'When you leave, when you are back, and whether you need visits or overnight stays.'], ['The routine', 'Meals, walks, sleeping place, favourite toys and what your pet is scared of.'], ['Emergency contacts', 'Your vet, a neighbour or friend nearby, and how to reach you.']],
    section: { title: 'Visits or an overnight stay?', paragraphs: ['Drop-in visits suit cats and settled adult dogs for short periods. Ask how long your pet will be alone between visits, and add another visit if the gap is too long.', 'An overnight stay is usually better for puppies, senior dogs, pets on medicine and dogs who get anxious alone.', 'For longer trips, book a short trial visit first. You see how your pet settles, and the sitter learns where everything is.'] },
    faqs: [
      { q: 'Is it safe to give a sitter my house keys?', a: 'Meet the sitter first and share keys only when you are comfortable. Partners go through ID verification and an interview. Lock away valuables, and tell your building security who is coming and when.' },
      { q: 'How early should I book for festivals?', a: 'As early as you can. Diwali, Christmas, New Year and long weekends are the busiest times, and fewer people are free.' },
      { q: 'Can the sitter give medicines?', a: 'Tell us the medicine, dose and time when you ask. We check that the sitter is comfortable giving it. Injections or complex care may need a vet or a clinic.' },
      PRICE, AREAS, SWAP,
    ],
    guides: ['pet-sitter-prep-checklist-traveling-without-pet', 'pet-sitting-vs-boarding-bangalore', 'questions-before-hiring-dog-walker-pet-sitter-india', 'in-home-pet-sitter-koramangala-btm-layout'], related: ['cat-sitting', 'pet-boarding', 'dog-walking'],
  },
  {
    slug: 'cat-sitting', name: 'Cat sitting', metaTitle: 'Cat Sitter in Bangalore: Cat Care at Home While You Travel',
    description: 'Travelling without your cat? Petixa finds a cat sitter in Bangalore to feed, play and clean the litter box at your home, with photo updates.',
    h1: 'Cat sitting in Bengaluru', card: 'Feeding, litter and play while you travel.',
    intro: 'Most cats would rather stay in their own space than travel to a new one. A sitter comes to your home, keeps the routine steady and checks that your cat is eating, drinking and using the litter box.',
    photo: photo('photo-1546177747-80e61bda11cb'), photoAlt: 'A long-haired cat relaxing on a white sofa', tone: 'bg-groom-soft',
    requestHref: '/find/pet-sitting', ask: 'a cat sitter at home',
    goodFor: ['Short trips and holidays', 'Shy cats who hide from visitors', 'Homes with two or more cats', 'Cats on a feeding or medicine schedule'],
    includedTitle: 'What each visit covers', included: ['Fresh food and water', 'Litter box scooped and floor swept around it', 'Play, or quiet company for shy cats', 'A look around for vomit, blood or anything unusual', 'Windows, balcony and doors checked before leaving', 'A photo and a note'],
    tellUs: [['Hiding places', 'Where your cat goes when scared, so the sitter can check without pulling them out.'], ['Food and litter', 'Brand, amount and timing. Leave a few extra days of both.'], ['Balcony rules', 'Which doors and windows must stay shut.']],
    section: { title: 'How often should a cat sitter visit?', paragraphs: ['Plan for at least one visit every day. Two are better for kittens, seniors, cats on medicine and cats who eat wet food.', 'Do not rely on an automatic feeder alone. A cat who stops eating, or a male cat who strains to pass urine, needs a vet quickly, and only a person will notice.', 'Ask the sitter to see your cat on every visit, even if it is only two eyes under the bed.'] },
    faqs: [
      { q: 'Can I leave my cat alone for two days?', a: 'It is safer to have someone visit every day. Food can spoil, water can spill, and illness can go unnoticed.' },
      { q: 'My cat hides from strangers. Will this work?', a: 'Often, yes. Start with a meeting while you are home. The sitter should sit quietly and let your cat come over in their own time.' },
      { q: 'Is cat boarding better than sitting?', a: 'Many cats settle better at home. Boarding can suit a cat who needs watching through the day and night. Your vet can help you decide if your cat has a health condition.' },
      PRICE, AREAS, SWAP,
    ],
    guides: ['cat-proof-balcony-windows-india', 'kitten-litter-training-guide', 'bringing-kitten-home-first-week', 'pet-sitter-prep-checklist-traveling-without-pet'], related: ['pet-sitting', 'home-vet-visit', 'pet-boarding'],
  },
  {
    slug: 'pet-boarding', name: 'Home boarding', metaTitle: 'Pet Boarding in Bangalore: Home Boarding for Dogs and Cats',
    description: 'Looking for pet boarding in Bangalore without a kennel? Ask Petixa about home boarding, where your dog or cat stays at a vetted sitter’s home.',
    h1: 'Home boarding for pets in Bengaluru', card: 'Your pet stays at a sitter’s home, not in a kennel.',
    intro: 'With home boarding, your pet stays in a sitter’s house while you are away. It suits friendly pets who like company and do not do well alone.',
    photo: photo('photo-1610123172037-c970be4d24d7'), photoAlt: 'A small dog sitting on a leather sofa in a living room', tone: 'bg-aasra-soft',
    requestHref: '/find/pet-sitting', ask: 'home boarding for my pet',
    goodFor: ['Trips of a few nights or more', 'Social dogs who like people around', 'When nobody can come to your home', 'House shifting or renovation work'],
    includedTitle: 'What to agree on before the stay', included: ['Who lives in the home, including children and other pets', 'Where your pet will sleep', 'How long your pet may be left alone', 'Meals, walks and medicines', 'Which vet to go to, and who pays', 'Drop-off, pick-up and photo updates'],
    tellUs: [['How your pet is with others', 'Other dogs, cats, children and strangers.'], ['Vaccination record', 'Keep rabies and core vaccines up to date, and tell us about tick and worm treatment.'], ['Things that upset them', 'Being alone, thunder, someone near their food bowl.']],
    section: { title: 'How to check a boarding home', paragraphs: ['Visit before you leave your pet there. Look at the balcony and windows, the main door, where food is kept, and how the resident pets behave.', 'Do one trial night before a long stay. It shows whether your pet eats, sleeps and settles.', 'Pack your pet’s usual food, a blanket that smells of home, medicines with written doses, and a copy of the vaccination card.'] },
    faqs: [
      { q: 'What is the difference between home boarding and a kennel?', a: 'In home boarding your pet lives in someone’s house with fewer animals around. A kennel or pet hotel keeps several pets on one site with staff on shifts. Visit either one before you decide.' },
      { q: 'What vaccines does my dog need for boarding?', a: 'Rabies and the core combination vaccine should be current. Many vets also suggest kennel cough before a stay with other dogs. Ask your vet at least two weeks ahead.' },
      { q: 'Can puppies be boarded?', a: 'It is better to wait until your vet says the vaccine course is complete. Until then, a sitter at your home is usually safer.' },
      PRICE, AREAS, SWAP,
    ],
    guides: ['pet-sitting-vs-boarding-bangalore', 'questions-before-hiring-dog-walker-pet-sitter-india', 'puppy-vaccination-schedule-india', 'pet-sitter-prep-checklist-traveling-without-pet'], related: ['pet-sitting', 'cat-sitting', 'dog-walking'],
  },
  {
    slug: 'home-vet-visit', name: 'Home vet visits', metaTitle: 'Vet at Home in Bangalore: Home Vet Visits for Dogs and Cats',
    description: 'Ask for a vet at home in Bangalore for vaccinations, check-ups and follow-ups. Good for nervous pets, seniors and homes with several animals.',
    h1: 'Vet visits at home in Bengaluru', card: 'Vaccinations, check-ups and follow-ups at home.',
    intro: 'Some pets shake at the clinic door, and some are too old or heavy to carry. Tell us what your pet needs and we check whether a vet can come to you, or call you back.',
    photo: photo('photo-1700665537650-1bf37979aae0'), photoAlt: 'Two vets holding and checking a small dog', tone: 'bg-brand-soft',
    requestHref: '/find/on-call-vet', ask: 'a vet visit at home',
    goodFor: ['Planned vaccinations', 'General check-ups', 'Senior pets who find travel hard', 'Cats who panic in a carrier', 'Homes with several pets'],
    includedTitle: 'What a home visit can cover', included: ['A physical check-up', 'Vaccinations, if the vet carries them', 'Follow-up after treatment', 'Advice on food, ticks, worms and behaviour', 'A clear next step if your pet needs a clinic'],
    tellUs: [['What you are seeing', 'Signs, when they started, and whether your pet is eating, drinking and passing urine.'], ['Past records', 'Vaccination card, medicines, allergies and recent reports.'], ['How your pet reacts', 'Tell us about biting or scratching, so the vet can come prepared.']],
    section: { title: 'When to go straight to a clinic', paragraphs: ['Petixa is not an emergency service. Go to the nearest open veterinary hospital, and call them on the way, if your pet has trouble breathing, heavy bleeding, collapse, a seizure, a swollen hard belly, suspected poisoning, a road injury or heatstroke.', 'A male cat who keeps trying to pass urine and cannot is also an emergency.', 'X-rays, scans, surgery, drips and most blood tests need a clinic. A home visit is best for planned care and mild problems.'] },
    faqs: [
      { q: 'Can my puppy be vaccinated at home?', a: 'Often, yes, if the vet carries the vaccine and your puppy is healthy that day. The vet should keep vaccines cold, add the sticker to your record book and note the next date.' },
      { q: 'Do you handle emergencies at night?', a: 'No. For an emergency, please go to the nearest veterinary hospital that is open. We help with planned visits and mild problems.' },
      { q: 'Can the vet do blood tests at home?', a: 'It depends on the vet and the test. Mention it in your request so we can ask before the visit.' },
      { q: 'How much does a home vet visit cost?', a: 'It depends on your area, the reason for the visit and any vaccine or medicine used. We confirm the visit charge with you before you book. Medicines and tests may be extra.' },
      AREAS,
    ],
    guides: ['puppy-vaccination-schedule-india', 'kitten-vaccination-schedule-india', 'deworming-schedule-puppies-kittens-india', 'dog-heatstroke-signs-first-aid-india'], related: ['pet-sitting', 'cat-sitting', 'pet-grooming'],
  },
  {
    slug: 'pet-grooming', name: 'Pet grooming', metaTitle: 'Pet Grooming at Home in Bangalore for Dogs and Cats',
    description: 'Ask about pet grooming at home in Bangalore: bath, brushing, nail trim and ear cleaning, planned around your pet’s coat, age and comfort.',
    h1: 'Pet grooming at home in Bengaluru', card: 'Bath, brush, nails and ears at home.',
    intro: 'Skip the car ride and the noisy salon. Tell us about your pet’s coat and temperament on WhatsApp, and we check for a groomer who can come to you.',
    photo: photo('photo-1597603413826-cd1c06b05222'), photoAlt: 'A wet dog being held gently during a bath', tone: 'bg-groom-soft',
    ask: 'pet grooming at home',
    goodFor: ['Dogs who get stressed in the car', 'Long coats that mat easily', 'Senior pets who cannot stand for long', 'Muddy monsoon weeks'],
    includedTitle: 'What you can ask for', included: ['Bath and towel or blow dry', 'Brushing and removing loose hair', 'Nail trimming', 'Ear cleaning on the outside', 'Paw and hygiene trim'],
    tellUs: [['Breed, coat and size', 'A photo helps, especially if there are mats.'], ['Skin or health problems', 'Itching, wounds, ear smell, seizures or heart disease. Some pets should see a vet first.'], ['Your space', 'Whether you have hot water, a balcony or bathroom drain, and a power point.']],
    section: { title: 'How often should you groom a dog in Bengaluru?', paragraphs: ['Short coats usually need a brush once a week. Long or double coats need brushing several times a week, and daily while shedding.', 'Many healthy dogs do well with a bath every four to six weeks. Bathing too often can dry the skin, so use a dog shampoo and ask your vet if your dog itches.', 'Do not shave a double-coated dog, such as a husky or golden retriever, to keep them cool. The coat helps protect the skin. Brushing out loose hair, shade and water work better.'] },
    faqs: [
      { q: 'Can you groom cats at home?', a: 'Ask us and share how your cat reacts to handling. Many cats need only brushing and a nail trim. A badly matted or very frightened cat should be seen by a vet.' },
      { q: 'Can I bathe my puppy before vaccination is complete?', a: 'Ask your vet about timing. If your puppy gets dirty, wiping with a warm damp cloth and drying fully is usually enough.' },
      { q: 'What if my dog tries to bite during a nail trim?', a: 'Tell us before the visit. The groomer should stop if your dog is very scared. Slow practice, or a visit to the vet, may be safer.' },
      PRICE, AREAS,
    ],
    guides: ['ticks-on-dogs-monsoon-guide-india', 'monthly-cost-of-dog-bangalore', 'dog-heatstroke-signs-first-aid-india'], related: ['dog-walking', 'home-vet-visit', 'pet-sitting'],
  },
  {
    slug: 'dog-training', name: 'Dog training', metaTitle: 'Dog Trainer in Bangalore: Reward-Based Training at Home',
    description: 'Looking for a dog trainer in Bangalore? Ask Petixa about reward-based training at home for puppies, leash pulling, jumping and basic manners.',
    h1: 'Dog training at home in Bengaluru', card: 'Reward-based help with manners and leash walking.',
    intro: 'Good training fits your home, your lift lobby and your street. Tell us on WhatsApp what you would like to change, and we look for a trainer who uses rewards, not fear.',
    photo: photo('photo-1778703939325-333519519bd4'), photoAlt: 'A black dog looking up at a treat in a person’s hand', tone: 'bg-walk-soft',
    ask: 'a dog trainer at home',
    goodFor: ['New puppies', 'Pulling on the leash', 'Jumping on guests', 'Barking at the doorbell or lift', 'Newly adopted dogs'],
    includedTitle: 'What sessions can work on', included: ['Name, sit, stay, come and leave it', 'Toilet training plan', 'Calm leash walking', 'Meeting guests and using the lift', 'Practice for you between sessions'],
    tellUs: [['The behaviour', 'What happens, when, and what you have tried. A short video helps.'], ['Your dog’s story', 'Age, how long they have been with you, and any illness or pain.'], ['Who is at home', 'Everyone should follow the same rules, including children and house help.']],
    section: { title: 'How to choose a dog trainer', paragraphs: ['Ask what happens when the dog gets it right, and what happens when the dog gets it wrong. Look for food, play and praise. Walk away from hitting, choke chains, shock collars or talk of “dominating” your dog.', 'Ask to watch a session. The dog should look relaxed and willing, and you should be learning too.', 'Growling, snapping or biting needs more than basic training. See a vet first to rule out pain, then ask for someone with experience in behaviour problems.'] },
    faqs: [
      { q: 'When can I start training my puppy?', a: 'On the day your puppy comes home. Keep it to a few minutes at a time, using small treats. Name, toilet habits and gentle handling come first.' },
      { q: 'Can an older dog be trained?', a: 'Yes. Adult and senior dogs learn well with rewards and short sessions. A sudden change in behaviour needs a vet check first.' },
      { q: 'How many sessions will my dog need?', a: 'It depends on the goal and how often you practise. Be careful of anyone who guarantees a result by a fixed date.' },
      PRICE, AREAS,
    ],
    guides: ['puppy-toilet-training-flat-india', 'bringing-puppy-home-first-week', 'pet-rules-apartments-societies-india', 'how-long-can-dog-be-left-alone'], related: ['dog-walking', 'pet-sitting', 'pet-boarding'],
  },
];

export const servicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const serviceHref = (slug: string) => `/bengaluru/${slug}`;

/** The service that best fits the readers of each blog topic. Others go to the Bengaluru page. */
const FOR_TOPIC: Record<string, string> = { 'Dog Care': 'dog-walking', 'Cat Care': 'cat-sitting', 'Pet Sitting & Walking': 'pet-sitting', 'Food & Treats': 'pet-sitting', 'Pet Health': 'home-vet-visit', Behaviour: 'dog-training', 'Breeds & Names': 'dog-walking' };
export function serviceForTopic(category: string) {
  const s = servicePage(FOR_TOPIC[category] ?? '');
  if (category === 'City Guides') return { href: '/cities', label: 'Find your city' };
  return s ? { href: serviceHref(s.slug), label: `${s.name} in Bengaluru` } : { href: '/bengaluru', label: 'Pet care in Bengaluru' };
}
