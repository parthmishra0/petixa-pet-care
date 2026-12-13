// Questions behind each service tile while bookings are paused (see lib/launch.ts).
// Shared by the request form (client), the server action that checks answers, and the admin list.

export type RequestService = 'pet-sitting' | 'dog-walking' | 'on-call-vet';
export type Answers = Record<string, string | string[]>;
export type Species = 'dog' | 'cat' | 'other';
/** `for` limits an option to some kinds of pet, so a dog owner never sees litter cleaning. */
export type Opt = { value: string; label: string; hint?: string; for?: Species[] };

type Base = { id: string; title: string; help?: string; showIf?: (a: Answers) => boolean };
export type ChoiceStep = Base & { kind: 'choice'; options: Opt[]; multi?: boolean; optional?: boolean };
export type DateStep = Base & { kind: 'date'; fields: Array<{ key: string; label: string; optional?: boolean; after?: string }> };
export type TextStep = Base & { kind: 'text'; placeholder?: string; optional?: boolean };
export type Step = { kind: 'pet'; id: 'pet'; title: string; help?: string } | ChoiceStep | DateStep | TextStep | { kind: 'where'; id: 'where'; title: string; help?: string } | { kind: 'contact'; id: 'contact'; title: string; help?: string };

export const REQUEST_LABEL: Record<RequestService, string> = {
  'pet-sitting': 'Pet sitting',
  'dog-walking': 'Dog walking',
  'on-call-vet': 'On-call vet',
};

const one = (a: Answers, k: string) => (typeof a[k] === 'string' ? (a[k] as string) : '');

const SLOT: Opt[] = [
  { value: 'morning', label: 'Morning', hint: '7 to 11 AM' },
  { value: 'afternoon', label: 'Afternoon', hint: '12 to 4 PM' },
  { value: 'evening', label: 'Evening', hint: '5 to 9 PM' },
];

export const REQUEST_STEPS: Record<RequestService, Step[]> = {
  'pet-sitting': [
    { kind: 'pet', id: 'pet', title: 'Who needs a sitter?' },
    {
      kind: 'choice', id: 'place', title: 'Where should your pet be looked after?',
      options: [
        { value: 'my_home', label: 'At my home', hint: 'A sitter comes to your place' },
        { value: 'sitter_home', label: "At the sitter's home", hint: 'Your pet stays with the sitter' },
        { value: 'either', label: 'Either is fine' },
      ],
    },
    {
      kind: 'choice', id: 'style', title: 'What kind of care do you need?',
      options: [
        { value: 'overnight', label: 'Overnight stay', hint: 'Someone with your pet through the night' },
        { value: 'visits', label: 'Day visits', hint: 'Drop-in visits while you are out' },
      ],
    },
    {
      kind: 'choice', id: 'visits_per_day', title: 'How many visits a day?', showIf: (a) => one(a, 'style') === 'visits',
      options: [{ value: '1', label: 'One visit' }, { value: '2', label: 'Two visits' }, { value: '3', label: 'Three visits' }],
    },
    {
      kind: 'date', id: 'dates', title: 'Which dates?', help: 'Pick your best guess if plans are not fixed yet.',
      fields: [{ key: 'start_date', label: 'From' }, { key: 'end_date', label: 'Until', after: 'start_date' }],
    },
    {
      kind: 'choice', id: 'care', title: 'What should the sitter take care of?', help: 'Pick all that apply.', multi: true, optional: true,
      options: [
        { value: 'feeding', label: 'Feeding on my schedule' },
        { value: 'medicines', label: 'Giving medicines' },
        { value: 'walks', label: 'Walks', for: ['dog'] },
        { value: 'potty', label: 'Cleaning up after accidents', for: ['dog'] },
        { value: 'litter', label: 'Cleaning the litter box', for: ['cat'] },
        { value: 'cage', label: 'Cleaning the cage or tank', for: ['other'] },
        { value: 'grooming', label: 'Brushing and grooming' },
        { value: 'company', label: 'Playtime and company' },
        { value: 'photos', label: 'Photo updates' },
      ],
    },
    { kind: 'text', id: 'notes', title: 'Anything the sitter should know?', optional: true, placeholder: 'Eats twice a day, scared of loud sounds, takes a thyroid tablet in the morning' },
    { kind: 'where', id: 'where', title: 'Where are you?' },
    { kind: 'contact', id: 'contact', title: 'How should we reach you?' },
  ],
  'dog-walking': [
    { kind: 'pet', id: 'pet', title: 'Who is going for a walk?', help: 'Walks are for dogs.' },
    {
      kind: 'choice', id: 'frequency', title: 'How often do you need walks?',
      options: [
        { value: 'once', label: 'Just once' },
        { value: 'some_days', label: 'A few days a week' },
        { value: 'daily', label: 'Every day' },
      ],
    },
    {
      kind: 'choice', id: 'days', title: 'Which days?', multi: true, showIf: (a) => one(a, 'frequency') === 'some_days',
      options: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => ({ value: d.toLowerCase(), label: d })),
    },
    {
      kind: 'choice', id: 'walks_per_day', title: 'How many walks a day?', showIf: (a) => one(a, 'frequency') !== 'once',
      options: [{ value: '1', label: 'Once a day' }, { value: '2', label: 'Twice a day' }],
    },
    { kind: 'choice', id: 'time', title: 'What time suits you?', help: 'Pick all that work.', multi: true, options: SLOT },
    {
      kind: 'choice', id: 'length', title: 'How long should each walk be?',
      options: [{ value: '30', label: '30 minutes' }, { value: '45', label: '45 minutes' }, { value: '60', label: '1 hour' }],
    },
    { kind: 'date', id: 'start', title: 'When should walks start?', fields: [{ key: 'start_date', label: 'Start date' }] },
    {
      kind: 'choice', id: 'behaviour', title: 'How is your dog on walks?', help: 'Pick all that apply. It helps us match the right walker.', multi: true, optional: true,
      options: [
        { value: 'friendly', label: 'Friendly with people and dogs' },
        { value: 'pulls', label: 'Pulls on the leash' },
        { value: 'reactive', label: 'Reacts to other dogs' },
        { value: 'nervous', label: 'Nervous of traffic or noise' },
        { value: 'puppy', label: 'Puppy, still learning' },
        { value: 'senior', label: 'Older, likes it slow' },
      ],
    },
    { kind: 'text', id: 'notes', title: 'Anything the walker should know?', optional: true, placeholder: 'Harness is by the door, avoid the park on 14th Main, gets a treat after' },
    { kind: 'where', id: 'where', title: 'Where should the walker come?' },
    { kind: 'contact', id: 'contact', title: 'How should we reach you?' },
  ],
  'on-call-vet': [
    { kind: 'pet', id: 'pet', title: 'Who needs a vet?' },
    {
      kind: 'choice', id: 'concern', title: 'What do you need help with?',
      options: [
        { value: 'vaccination', label: 'Vaccination' },
        { value: 'checkup', label: 'General check-up' },
        { value: 'unwell', label: 'Unwell or injured' },
        { value: 'followup', label: 'Follow-up after treatment' },
        { value: 'advice', label: 'Advice on food, behaviour or care' },
      ],
    },
    {
      kind: 'choice', id: 'urgency', title: 'How soon do you need help?',
      options: [
        { value: 'emergency', label: 'It is an emergency', hint: 'Heavy bleeding, trouble breathing, collapse, poisoning' },
        { value: 'today', label: 'Today if possible' },
        { value: 'soon', label: 'In the next few days' },
        { value: 'planning', label: 'Just planning ahead' },
      ],
    },
    {
      kind: 'choice', id: 'mode', title: 'How would you like to see the vet?',
      options: [
        { value: 'home_visit', label: 'Vet visit at home' },
        { value: 'call', label: 'Phone or video call' },
        { value: 'either', label: 'Either is fine' },
      ],
    },
    {
      kind: 'text', id: 'symptoms', title: 'What are you noticing, and since when?', showIf: (a) => ['unwell', 'followup'].includes(one(a, 'concern')),
      placeholder: 'Not eating since yesterday, vomited twice this morning, a bit quiet',
    },
    { kind: 'date', id: 'preferred', title: 'Which day suits you?', showIf: (a) => !['emergency', 'today'].includes(one(a, 'urgency')), fields: [{ key: 'preferred_date', label: 'Preferred day' }] },
    { kind: 'choice', id: 'time', title: 'What time of day suits you?', showIf: (a) => one(a, 'urgency') !== 'emergency', optional: true, options: SLOT },
    { kind: 'text', id: 'notes', title: 'Anything else the vet should know?', optional: true, placeholder: 'Last vaccination in March, on a skin medicine, had surgery last year' },
    { kind: 'where', id: 'where', title: 'Where are you?' },
    { kind: 'contact', id: 'contact', title: 'How should we reach you?' },
  ],
};

export const isRequestService = (s: string): s is RequestService => s in REQUEST_STEPS;

export const toSpecies = (s: string | null | undefined): Species => (s === 'dog' || s === 'cat' ? s : 'other');

/** The options of a choice step that fit this kind of pet. */
export const optionsFor = (step: ChoiceStep, species: Species) => step.options.filter((o) => !o.for || o.for.includes(species));

/** Steps that apply to these answers, in order. */
export const visibleSteps = (service: RequestService, a: Answers) => REQUEST_STEPS[service].filter((s) => !('showIf' in s) || !s.showIf || s.showIf(a));

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Keeps only answers to visible steps, with known option values. Returns an error message if a required one is missing. */
export function cleanAnswers(service: RequestService, raw: unknown, today: string, species: Species): { answers: Answers; error?: string } {
  const src: Answers = raw && typeof raw === 'object' ? (raw as Answers) : {};
  const out: Answers = {};
  for (const step of visibleSteps(service, src)) {
    if (step.kind === 'choice') {
      const allowed = new Set(optionsFor(step, species).map((o) => o.value));
      const v = src[step.id];
      if (step.multi) {
        const list = (Array.isArray(v) ? v : []).filter((x) => typeof x === 'string' && allowed.has(x));
        if (!list.length && !step.optional) return { answers: out, error: `Please answer: ${step.title}` };
        if (list.length) out[step.id] = [...new Set(list)];
      } else {
        const s = typeof v === 'string' && allowed.has(v) ? v : '';
        if (!s && !step.optional) return { answers: out, error: `Please answer: ${step.title}` };
        if (s) out[step.id] = s;
      }
    } else if (step.kind === 'date') {
      for (const f of step.fields) {
        const v = typeof src[f.key] === 'string' ? (src[f.key] as string) : '';
        if (!v) { if (f.optional) continue; return { answers: out, error: `Please pick a date: ${f.label}` }; }
        if (!DATE.test(v) || v < today) return { answers: out, error: 'Please pick a date from today onwards' };
        if (f.after && typeof out[f.after] === 'string' && v < (out[f.after] as string)) return { answers: out, error: `"${f.label}" should be on or after the start date` };
        out[f.key] = v;
      }
    } else if (step.kind === 'text' && step.id !== 'notes') {
      const v = typeof src[step.id] === 'string' ? (src[step.id] as string).trim().slice(0, 1000) : '';
      if (!v && !step.optional) return { answers: out, error: `Please answer: ${step.title}` };
      if (v) out[step.id] = v;
    }
  }
  return { answers: out };
}

/** Readable "question: answer" lines for the admin list and the pet parent's own list. */
export function answerLines(service: string, a: Answers): Array<[string, string]> {
  if (!isRequestService(service)) return [];
  const lines: Array<[string, string]> = [];
  for (const step of REQUEST_STEPS[service]) {
    if (step.kind === 'choice') {
      const v = a[step.id];
      if (v == null) continue;
      const vals = Array.isArray(v) ? v : [v];
      const text = vals.map((x) => step.options.find((o) => o.value === x)?.label ?? x).join(', ');
      if (text) lines.push([step.title, text]);
    } else if (step.kind === 'date') {
      const parts = step.fields.filter((f) => typeof a[f.key] === 'string').map((f) => `${f.label} ${fmtDay(a[f.key] as string)}`);
      if (parts.length) lines.push([step.title, parts.join(', ')]);
    } else if (step.kind === 'text' && step.id !== 'notes' && typeof a[step.id] === 'string') {
      lines.push([step.title, a[step.id] as string]);
    }
  }
  return lines;
}

export function fmtDay(d: string) {
  const dt = new Date(`${d}T00:00:00+05:30`);
  return Number.isNaN(dt.getTime()) ? d : new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(dt);
}

export const REQUEST_STATUS: Record<string, { text: string; cls: string }> = {
  new: { text: 'Received', cls: 'bg-brand-soft text-brand-dark' },
  contacted: { text: 'We have been in touch', cls: 'bg-sit-soft text-sit' },
  arranged: { text: 'Care arranged', cls: 'bg-aasra-soft text-aasra' },
  closed: { text: 'Closed', cls: 'bg-sunken text-muted' },
};
