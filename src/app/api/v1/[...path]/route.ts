import { errorResponse } from '@/lib/http';

async function notFound(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  // A catch-all parameter contains one array item per URL segment.
  const { path } = await context.params;
  const requestedPath = new URL(request.url).pathname;

  return errorResponse(request, 404, `The path "${requestedPath}" is not valid.`, path);
}

export { notFound as GET, notFound as POST, notFound as PUT, notFound as PATCH, notFound as DELETE };
