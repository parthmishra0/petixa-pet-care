import { redirect } from 'next/navigation';

/** The long application form that was here is now the short registration at /join. */
export default function Apply() {
  redirect('/join');
}
