// Explicitly reject the root even when an earlier deployment cached a homepage.
export function onRequest() {
  return new Response('404', {
    status: 404,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
