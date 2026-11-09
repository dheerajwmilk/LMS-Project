import { errorResponse } from '@/lib/http';

function notFound(request: Request) {
  return errorResponse(request, 404, 'API route not found');
}

export { notFound as GET, notFound as POST, notFound as PUT, notFound as PATCH, notFound as DELETE };
