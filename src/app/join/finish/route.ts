import { type NextRequest, NextResponse } from 'next/server';
import { finishJoin } from '@/lib/join-save';

/** Where people land after signing in from /join: saves the answers they already gave. */
export async function GET(request: NextRequest) {
  return NextResponse.redirect(new URL(await finishJoin(), request.url));
}
