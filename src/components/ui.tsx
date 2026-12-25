import Link from 'next/link';
import Image from 'next/image';
import { PawPrint, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getSiteSettings } from '@/lib/theme';
import { optimisable } from '@/components/Photo';
import { cx, label, STATUS_STYLE } from '@/lib/utils';

export async function Logo({ light = false, height, showName = true }: { light?: boolean; height?: number; showName?: boolean }) {
  const { theme, general } = await getSiteSettings();
  const h = height ?? theme.logo_height;
  const mark = optimisable(theme.logo_url) ? (
    <Image src={theme.logo_url} alt="" width={0} height={0} sizes="160px" priority style={{ height: h, width: 'auto' }} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={theme.logo_url} alt="" style={{ height: h, width: 'auto' }} />
  );
  return (
    <span className="inline-flex items-center gap-2.5 font-display font-extrabold [font-stretch:112%]">
      <span className={light ? 'rounded-xl bg-white px-1.5 py-1' : ''}>{mark}</span>
      {showName && <span className={cx('text-xl', light ? 'text-white' : 'text-ink')}>{general.site_name.split(' ')[0]}<span className="max-sm:sr-only"> {general.site_name.split(' ').slice(1).join(' ')}</span></span>}
      {!showName && <span className="sr-only">{general.site_name}</span>}
    </span>
  );
}

export function Flash({ error, message }: { error?: string; message?: string }) {
  if (!error && !message) return null;
  return (
    <div
      role={error ? 'alert' : 'status'}
      className={cx(
        'mb-5 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm',
        error ? 'border-red-200 bg-red-50 text-red-800' : 'border-green-200 bg-green-50 text-green-800',
      )}
    >
      {error ? <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
      <span>{error ?? message}</span>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return <span className={cx('badge', STATUS_STYLE[status] ?? 'bg-sunken text-ink')}>{label(status)}</span>;
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-lg text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Empty({ title, hint, href, cta }: { title: string; hint?: string; href?: string; cta?: string }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-12 text-center">
      <PawPrint className="h-8 w-8 text-brand" aria-hidden />
      <p className="font-semibold">{title}</p>
      {hint && <p className="max-w-md text-sm text-muted">{hint}</p>}
      {href && cta && (
        <Link href={href} className="btn-primary mt-2">
          {cta}
        </Link>
      )}
    </div>
  );
}

export function Stat({ title, value, hint }: { title: string; value: string | number; hint?: string }) {
  return (
    <div className="card p-5">
      <p className="font-semibold text-muted">{title}</p>
      <p className="mt-2 font-display text-5xl font-extrabold leading-none">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Field({
  name,
  id = name,
  label: text,
  type = 'text',
  defaultValue,
  required,
  placeholder,
  hint,
  autoComplete,
}: {
  name: string;
  /** Only needed when two boxes on one page share a name. */
  id?: string;
  label: string;
  type?: string;
  defaultValue?: string | number | null;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {text}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue ?? ''}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="input"
      />
      {hint && <p className="mt-1 text-base text-muted">{hint}</p>}
    </div>
  );
}

export function SelectField({
  name,
  label: text,
  options,
  defaultValue,
  required,
}: {
  name: string;
  label: string;
  options: Array<string | { value: string; label: string }>;
  defaultValue?: string | null;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {text}
      </label>
      <select id={name} name={name} defaultValue={defaultValue ?? ''} required={required} className="input">
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => {
          const v = typeof o === 'string' ? o : o.value;
          const l = typeof o === 'string' ? label(o) : o.label;
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export function TextArea({
  name,
  label: text,
  defaultValue,
  rows = 3,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  rows?: number;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {text}
      </label>
      <textarea id={name} name={name} rows={rows} defaultValue={defaultValue ?? ''} placeholder={placeholder} required={required} className="input" />
    </div>
  );
}
