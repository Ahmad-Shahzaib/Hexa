import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

const DEFAULT_PATHS = [
  '/',
  '/about',
  '/projects',
  '/products',
  '/blog',
  '/cfm-calculator',
  '/contact',
  '/distributor',
  '/privacy',
];

function isAuthorized(req: NextRequest, bodySecret?: string): boolean {
  const configuredSecret =
    process.env.FRONTEND_REVALIDATE_SECRET || process.env.REVALIDATE_SECRET || '';
  if (!configuredSecret) {
    return true;
  }

  const headerSecret = req.headers.get('x-revalidate-secret') || '';
  const querySecret = req.nextUrl.searchParams.get('secret') || '';
  return (
    headerSecret === configuredSecret ||
    bodySecret === configuredSecret ||
    querySecret === configuredSecret
  );
}

async function handleRevalidate(req: NextRequest) {
  let body: {
    paths?: unknown;
    tags?: unknown;
    revalidateLayout?: unknown;
    secret?: string;
    source?: string;
  } = {};

  if (req.method === 'POST') {
    try {
      body = await req.json();
    } catch {
      body = {};
    }
  }

  if (!isAuthorized(req, body.secret)) {
    return NextResponse.json(
      { revalidated: false, message: 'Invalid revalidation secret' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const queryPath = req.nextUrl.searchParams.get('path');
  const rawPaths = Array.isArray(body.paths)
    ? body.paths.map((p) => String(p))
    : queryPath
      ? [queryPath]
      : DEFAULT_PATHS;

  const paths = Array.from(
    new Set(
      rawPaths
        .filter(Boolean)
        .map((p) => (p.startsWith('/') ? p : `/${p}`))
    )
  );

  const rawTags = Array.isArray(body.tags) ? body.tags.map((t) => String(t)) : [];
  const tags = Array.from(new Set(['cms-data', ...rawTags].filter(Boolean)));

  for (const tag of tags) {
    revalidateTag(tag);
  }

  if (body.revalidateLayout !== false) {
    revalidatePath('/', 'layout');
  }

  for (const path of paths) {
    revalidatePath(path, 'page');
  }

  return NextResponse.json(
    {
      revalidated: true,
      paths,
      tags,
      source: body.source || null,
      now: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    }
  );
}

export async function POST(req: NextRequest) {
  return handleRevalidate(req);
}

export async function GET(req: NextRequest) {
  return handleRevalidate(req);
}
