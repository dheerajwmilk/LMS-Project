import { randomUUID } from 'node:crypto';

export function jsonResponse(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'X-Request-Id': randomUUID(), 'Cache-Control': 'no-store' },
  });
}

export function errorResponse(request: Request, status: number, message: string, segments?: string[]) {
  const requestId = randomUUID();
  return Response.json({
    statusCode: status,
    message,
    path: new URL(request.url).pathname,
    ...(segments !== undefined ? { segments } : {}),
    requestId,
    timestamp: new Date().toISOString(),
  }, { status, headers: { 'X-Request-Id': requestId, 'Cache-Control': 'no-store' } });
}
