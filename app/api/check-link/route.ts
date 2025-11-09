import { NextRequest, NextResponse } from 'next/server';
import { checkLinkExists } from '@/lib/firestore';
import { validateLink } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const link = searchParams.get('link');

  if (!link) {
    return NextResponse.json(
      { error: 'Link parameter is required' },
      { status: 400 }
    );
  }

  if (!validateLink(link)) {
    return NextResponse.json(
      { error: 'Invalid link format', valid: false },
      { status: 400 }
    );
  }

  try {
    const exists = await checkLinkExists(link);
    return NextResponse.json({ exists, available: !exists });
  } catch (error) {
    console.error('Error checking link:', error);
    return NextResponse.json(
      { error: 'Failed to check link' },
      { status: 500 }
    );
  }
}

